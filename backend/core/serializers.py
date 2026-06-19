from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import serializers

from .models import (
    Feedback, FixedDeposit, Goal, GoldInvestment, Investment, Notification, Portfolio,
    PriceHistory, Profile, RecurringDeposit, Report, SIP, Transaction, Watchlist,
)
from .services.calculations import add_months_approx, fd_maturity, rd_maturity, sip_future_value


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class ProfileSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source='user.email', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Profile
        fields = [
            'id', 'username', 'email', 'full_name', 'phone', 'risk_type',
            'default_currency', 'avatar_url', 'bio', 'theme',
            'email_notifications', 'price_alerts',
        ]


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    full_name = serializers.CharField(max_length=120, required=False, allow_blank=True)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('Email already exists.')
        return value

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError('Username already exists.')
        return value

    def create(self, validated_data):
        full_name = validated_data.pop('full_name', '')
        user = User.objects.create_user(**validated_data)
        Profile.objects.create(user=user, full_name=full_name or user.username)
        Portfolio.objects.create(user=user, name='My Portfolio')
        return user


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        username = attrs.get('username')
        password = attrs.get('password')
        user = authenticate(username=username, password=password)
        if user is None:
            try:
                found = User.objects.get(email__iexact=username)
                user = authenticate(username=found.username, password=password)
            except User.DoesNotExist:
                pass
        if user is None:
            raise serializers.ValidationError('Invalid login credentials.')
        attrs['user'] = user
        return attrs


class PortfolioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Portfolio
        fields = ['id', 'name', 'description', 'base_currency', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class InvestmentSerializer(serializers.ModelSerializer):
    profit_loss = serializers.SerializerMethodField()
    profit_loss_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Investment
        fields = [
            'id', 'portfolio', 'asset_type', 'name', 'symbol', 'quantity',
            'buy_price', 'current_price', 'invested_amount', 'current_value',
            'buy_date', 'broker_name', 'category', 'sector', 'notes',
            'profit_loss', 'profit_loss_percentage', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_profit_loss(self, obj):
        return float(obj.current_value - obj.invested_amount)

    def get_profit_loss_percentage(self, obj):
        if obj.invested_amount:
            return float((obj.current_value - obj.invested_amount) / obj.invested_amount * 100)
        return 0


class GoldInvestmentSerializer(serializers.ModelSerializer):
    invested_amount = serializers.SerializerMethodField()
    current_value = serializers.SerializerMethodField()

    class Meta:
        model = GoldInvestment
        fields = [
            'id', 'portfolio', 'gold_type', 'gram', 'buy_price', 'current_price',
            'buy_date', 'notes', 'invested_amount', 'current_value', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_invested_amount(self, obj):
        return float(obj.invested_amount)

    def get_current_value(self, obj):
        return float(obj.current_value)


class FixedDepositSerializer(serializers.ModelSerializer):
    class Meta:
        model = FixedDeposit
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate(self, attrs):
        principal = attrs.get('principal_amount', getattr(self.instance, 'principal_amount', 0))
        rate = attrs.get('interest_rate', getattr(self.instance, 'interest_rate', 0))
        months = attrs.get('duration_months', getattr(self.instance, 'duration_months', 0))
        start_date = attrs.get('start_date', getattr(self.instance, 'start_date', None))
        if not attrs.get('maturity_amount'):
            attrs['maturity_amount'] = fd_maturity(principal, rate, months)
        if not attrs.get('maturity_date') and start_date:
            attrs['maturity_date'] = add_months_approx(start_date, months)
        return attrs


class RecurringDepositSerializer(serializers.ModelSerializer):
    class Meta:
        model = RecurringDeposit
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate(self, attrs):
        monthly = attrs.get('monthly_deposit', getattr(self.instance, 'monthly_deposit', 0))
        rate = attrs.get('interest_rate', getattr(self.instance, 'interest_rate', 0))
        months = attrs.get('duration_months', getattr(self.instance, 'duration_months', 0))
        start_date = attrs.get('start_date', getattr(self.instance, 'start_date', None))
        if not attrs.get('maturity_amount'):
            attrs['maturity_amount'] = rd_maturity(monthly, rate, months)
        if not attrs.get('maturity_date') and start_date:
            attrs['maturity_date'] = add_months_approx(start_date, months)
        return attrs


class SIPSerializer(serializers.ModelSerializer):
    class Meta:
        model = SIP
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate(self, attrs):
        monthly = attrs.get('monthly_sip_amount', getattr(self.instance, 'monthly_sip_amount', 0))
        expected = attrs.get('expected_return', getattr(self.instance, 'expected_return', 0))
        months = attrs.get('duration_months', getattr(self.instance, 'duration_months', 0))
        if not attrs.get('total_invested'):
            attrs['total_invested'] = monthly * months
        if not attrs.get('estimated_future_value'):
            attrs['estimated_future_value'] = sip_future_value(monthly, expected, months)
        return attrs


class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']


class WatchlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Watchlist
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']


class PriceHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceHistory
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']


class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = ['id', 'rating', 'message', 'status', 'created_at', 'updated_at']
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']


class GoalSerializer(serializers.ModelSerializer):
    progress_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Goal
        fields = ['id', 'portfolio', 'title', 'target_amount', 'target_date', 'notes', 'progress_percentage', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_progress_percentage(self, obj):
        from .services.calculations import portfolio_summary
        summary = portfolio_summary(obj.portfolio)
        target = obj.target_amount or 0
        if target:
            return min(float(summary['current_value']) / float(target) * 100, 100)
        return 0
