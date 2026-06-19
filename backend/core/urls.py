from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    EducationalAIAPIView, ExportReportAPIView, FeedbackViewSet, FixedDepositViewSet,
    GoalViewSet, GoldInvestmentViewSet, GoogleAuthAPIView, InvestmentViewSet,
    LivePriceAPIView, LoginAPIView, MeAPIView, NotificationViewSet, PasswordResetConfirmAPIView,
    PasswordResetRequestAPIView, PortfolioSummaryAPIView, PortfolioViewSet,
    PriceHistoryViewSet, RecurringDepositViewSet, RegisterAPIView, ReportViewSet,
    SIPViewSet, TransactionViewSet, WatchlistViewSet,
)

router = DefaultRouter()
router.register('portfolios', PortfolioViewSet, basename='portfolio')
router.register('investments', InvestmentViewSet, basename='investment')
router.register('gold', GoldInvestmentViewSet, basename='gold')
router.register('fixed-deposits', FixedDepositViewSet, basename='fixed-deposit')
router.register('recurring-deposits', RecurringDepositViewSet, basename='recurring-deposit')
router.register('sips', SIPViewSet, basename='sip')
router.register('transactions', TransactionViewSet, basename='transaction')
router.register('watchlist', WatchlistViewSet, basename='watchlist')
router.register('price-history', PriceHistoryViewSet, basename='price-history')
router.register('reports', ReportViewSet, basename='report')
router.register('feedback', FeedbackViewSet, basename='feedback')
router.register('notifications', NotificationViewSet, basename='notification')
router.register('goals', GoalViewSet, basename='goal')

urlpatterns = [
    path('auth/register/', RegisterAPIView.as_view(), name='register'),
    path('auth/login/', LoginAPIView.as_view(), name='login'),
    path('auth/google/', GoogleAuthAPIView.as_view(), name='google-auth'),
    path('auth/password-reset/', PasswordResetRequestAPIView.as_view(), name='password-reset'),
    path('auth/password-reset/confirm/', PasswordResetConfirmAPIView.as_view(), name='password-reset-confirm'),
    path('auth/me/', MeAPIView.as_view(), name='me'),
    path('portfolio-summary/', PortfolioSummaryAPIView.as_view(), name='portfolio-summary'),
    path('reports/export/', ExportReportAPIView.as_view(), name='reports-export'),
    path('live-price/', LivePriceAPIView.as_view(), name='live-price'),
    path('ai/explain/', EducationalAIAPIView.as_view(), name='ai-explain'),
    path('', include(router.urls)),
]
