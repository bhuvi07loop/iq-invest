import requests
from django.conf import settings
from django.contrib.auth.models import User
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.utils.encoding import force_bytes, force_str
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from rest_framework import generics, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    Feedback, FixedDeposit, Goal, GoldInvestment, Investment, Notification, Portfolio,
    PriceHistory, Profile, RecurringDeposit, Report, SIP, Transaction, Watchlist,
)
from .permissions import IsPortfolioOwner
from .serializers import (
    FeedbackSerializer, FixedDepositSerializer, GoalSerializer, GoldInvestmentSerializer,
    InvestmentSerializer, LoginSerializer, NotificationSerializer, PortfolioSerializer,
    PriceHistorySerializer, ProfileSerializer, RecurringDepositSerializer, RegisterSerializer,
    ReportSerializer, SIPSerializer, TransactionSerializer, UserSerializer, WatchlistSerializer,
)
from .services.calculations import DISCLAIMER, portfolio_summary
from .services.exporters import export_csv, export_pdf, export_xlsx


def token_response(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
        'user': UserSerializer(user).data,
        'profile': ProfileSerializer(user.profile).data if hasattr(user, 'profile') else None,
    }


class RegisterAPIView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(token_response(user), status=status.HTTP_201_CREATED)


class LoginAPIView(TokenObtainPairView):
    serializer_class = LoginSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(token_response(serializer.validated_data['user']))


class GoogleAuthAPIView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        credential = request.data.get('credential')
        if not credential:
            return Response({'detail': 'Google credential token is required.'}, status=400)
        if not settings.GOOGLE_CLIENT_ID:
            return Response({'detail': 'GOOGLE_CLIENT_ID is not configured.'}, status=500)
        try:
            info = id_token.verify_oauth2_token(
                credential,
                google_requests.Request(),
                settings.GOOGLE_CLIENT_ID,
            )
        except Exception:
            return Response({'detail': 'Invalid Google token.'}, status=400)

        email = info.get('email')
        if not email:
            return Response({'detail': 'Google email not found.'}, status=400)

        username = email.split('@')[0]
        user, created = User.objects.get_or_create(email=email, defaults={'username': username})
        if created:
            user.set_unusable_password()
            user.first_name = info.get('given_name', '')
            user.last_name = info.get('family_name', '')
            user.save()
            Profile.objects.create(user=user, full_name=info.get('name', username), avatar_url=info.get('picture', ''))
            Portfolio.objects.create(user=user, name='My Portfolio')
        elif not hasattr(user, 'profile'):
            Profile.objects.create(user=user, full_name=info.get('name', user.username))
        return Response(token_response(user))


class MeAPIView(APIView):
    def get(self, request):
        profile, _ = Profile.objects.get_or_create(user=request.user, defaults={'full_name': request.user.username})
        return Response({'user': UserSerializer(request.user).data, 'profile': ProfileSerializer(profile).data})

    def patch(self, request):
        profile, _ = Profile.objects.get_or_create(user=request.user, defaults={'full_name': request.user.username})
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PasswordResetRequestAPIView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        if not email:
            return Response({'detail': 'Email is required.'}, status=400)
        user = User.objects.filter(email__iexact=email).first()
        if user:
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)
            link = f'{settings.FRONTEND_URL}/reset-password?uid={uid}&token={token}'
            send_mail(
                "IQ\'s Invest Password Reset",
                f'Use this link to reset your password: {link}',
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=True,
            )
        return Response({'detail': 'If the email exists, a password reset link has been sent.'})


class PasswordResetConfirmAPIView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        uid = request.data.get('uid')
        token = request.data.get('token')
        password = request.data.get('password')
        if not all([uid, token, password]):
            return Response({'detail': 'uid, token and password are required.'}, status=400)
        try:
            user_id = force_str(urlsafe_base64_decode(uid))
            user = User.objects.get(pk=user_id)
        except Exception:
            return Response({'detail': 'Invalid reset link.'}, status=400)
        if not default_token_generator.check_token(user, token):
            return Response({'detail': 'Invalid or expired token.'}, status=400)
        user.set_password(password)
        user.save()
        return Response({'detail': 'Password reset successful.'})


class PortfolioViewSet(viewsets.ModelViewSet):
    serializer_class = PortfolioSerializer
    permission_classes = [permissions.IsAuthenticated, IsPortfolioOwner]

    def get_queryset(self):
        return Portfolio.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['get'])
    def summary(self, request, pk=None):
        return Response(portfolio_summary(self.get_object()))


class PortfolioChildViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated, IsPortfolioOwner]

    def get_queryset(self):
        return super().get_queryset().filter(portfolio__user=self.request.user)

    def _check_portfolio(self, serializer):
        portfolio = serializer.validated_data.get('portfolio') or getattr(serializer.instance, 'portfolio', None)
        if portfolio and portfolio.user_id != self.request.user.id:
            raise PermissionDenied('You do not own this portfolio.')

    def perform_create(self, serializer):
        self._check_portfolio(serializer)
        serializer.save()

    def perform_update(self, serializer):
        self._check_portfolio(serializer)
        serializer.save()


class InvestmentViewSet(PortfolioChildViewSet):
    serializer_class = InvestmentSerializer
    queryset = Investment.objects.all()
    filterset_fields = ['portfolio', 'asset_type', 'sector']
    search_fields = ['name', 'symbol', 'sector', 'broker_name']
    ordering_fields = ['buy_date', 'invested_amount', 'current_value']


class GoldInvestmentViewSet(PortfolioChildViewSet):
    serializer_class = GoldInvestmentSerializer
    queryset = GoldInvestment.objects.all()
    filterset_fields = ['portfolio', 'gold_type']


class FixedDepositViewSet(PortfolioChildViewSet):
    serializer_class = FixedDepositSerializer
    queryset = FixedDeposit.objects.all()
    filterset_fields = ['portfolio', 'bank_name']


class RecurringDepositViewSet(PortfolioChildViewSet):
    serializer_class = RecurringDepositSerializer
    queryset = RecurringDeposit.objects.all()
    filterset_fields = ['portfolio', 'bank_name']


class SIPViewSet(PortfolioChildViewSet):
    serializer_class = SIPSerializer
    queryset = SIP.objects.all()
    filterset_fields = ['portfolio', 'fund_name']


class TransactionViewSet(PortfolioChildViewSet):
    serializer_class = TransactionSerializer
    queryset = Transaction.objects.all()
    filterset_fields = ['portfolio', 'transaction_type']


class WatchlistViewSet(PortfolioChildViewSet):
    serializer_class = WatchlistSerializer
    queryset = Watchlist.objects.all()
    filterset_fields = ['portfolio', 'symbol', 'alert_enabled']
    search_fields = ['name', 'symbol']


class PriceHistoryViewSet(PortfolioChildViewSet):
    serializer_class = PriceHistorySerializer
    queryset = PriceHistory.objects.all()
    filterset_fields = ['portfolio', 'symbol']


class ReportViewSet(PortfolioChildViewSet):
    serializer_class = ReportSerializer
    queryset = Report.objects.all()
    filterset_fields = ['portfolio', 'report_type']


class GoalViewSet(PortfolioChildViewSet):
    serializer_class = GoalSerializer
    queryset = Goal.objects.all()
    filterset_fields = ['portfolio']


class FeedbackViewSet(viewsets.ModelViewSet):
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Feedback.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save(update_fields=['is_read'])
        return Response({'detail': 'Marked as read.'})


class PortfolioSummaryAPIView(APIView):
    def get(self, request):
        portfolio_id = request.query_params.get('portfolio')
        qs = Portfolio.objects.filter(user=request.user)
        portfolio = qs.filter(id=portfolio_id).first() if portfolio_id else qs.first()
        if not portfolio:
            return Response({'detail': 'Portfolio not found.'}, status=404)
        return Response(portfolio_summary(portfolio))


class ExportReportAPIView(APIView):
    def get(self, request):
        portfolio_id = request.query_params.get('portfolio')
        file_format = request.query_params.get('format', 'pdf').lower()
        qs = Portfolio.objects.filter(user=request.user)
        portfolio = qs.filter(id=portfolio_id).first() if portfolio_id else qs.first()
        if not portfolio:
            return Response({'detail': 'Portfolio not found.'}, status=404)
        summary = portfolio_summary(portfolio)
        Report.objects.create(portfolio=portfolio, title=f'{portfolio.name} Report', report_type=Report.ReportType.CUSTOM, summary=summary)
        if file_format == 'csv':
            return export_csv(summary)
        if file_format == 'xlsx':
            return export_xlsx(summary)
        return export_pdf(summary)


class LivePriceAPIView(APIView):
    def get(self, request):
        symbol = request.query_params.get('symbol')
        if not symbol:
            return Response({'detail': 'symbol query parameter is required.'}, status=400)
        if not settings.MARKET_API_KEY:
            return Response({'symbol': symbol.upper(), 'price': None, 'detail': 'MARKET_API_KEY is not configured. Use manual current price update.'})
        try:
            data = requests.get('https://www.alphavantage.co/query', params={
                'function': 'GLOBAL_QUOTE',
                'symbol': symbol,
                'apikey': settings.MARKET_API_KEY,
            }, timeout=10).json()
            price = data.get('Global Quote', {}).get('05. price')
            return Response({'symbol': symbol.upper(), 'price': price, 'provider': 'Alpha Vantage-style API'})
        except Exception as exc:
            return Response({'detail': 'Unable to fetch price.', 'error': str(exc)}, status=502)


class EducationalAIAPIView(APIView):
    def get(self, request):
        qs = Portfolio.objects.filter(user=request.user)
        portfolio_id = request.query_params.get('portfolio')
        portfolio = qs.filter(id=portfolio_id).first() if portfolio_id else qs.first()
        if not portfolio:
            return Response({'detail': 'Portfolio not found.'}, status=404)
        summary = portfolio_summary(portfolio)
        explanation = (
            f"Your diversification score is {summary['diversification_score']} and risk score is {summary['risk_score']}. "
            "This educational explanation helps you understand concentration, asset mix and goal progress. "
            "It is not a buy/sell recommendation."
        )
        return Response({'disclaimer': DISCLAIMER, 'explanation': explanation, 'summary': summary})
