from decimal import Decimal
from django.contrib.auth.models import User
from django.db import models
from django.utils import timezone


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Profile(TimeStampedModel):
    class RiskType(models.TextChoices):
        LOW = 'LOW', 'Low'
        MODERATE = 'MODERATE', 'Moderate'
        HIGH = 'HIGH', 'High'

    class Theme(models.TextChoices):
        SYSTEM = 'system', 'System'
        LIGHT = 'light', 'Light'
        DARK = 'dark', 'Dark'

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    full_name = models.CharField(max_length=120, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    risk_type = models.CharField(max_length=20, choices=RiskType.choices, default=RiskType.MODERATE)
    default_currency = models.CharField(max_length=10, default='INR')
    avatar_url = models.URLField(blank=True)
    bio = models.TextField(blank=True)
    theme = models.CharField(max_length=20, choices=Theme.choices, default=Theme.DARK)
    email_notifications = models.BooleanField(default=True)
    price_alerts = models.BooleanField(default=True)

    def __str__(self):
        return self.full_name or self.user.username


class Portfolio(TimeStampedModel):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='portfolios')
    name = models.CharField(max_length=120, default='My Portfolio')
    description = models.TextField(blank=True)
    base_currency = models.CharField(max_length=10, default='INR')

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} - {self.user.username}'


class Investment(TimeStampedModel):
    class AssetType(models.TextChoices):
        STOCK = 'STOCK', 'Indian Stock'
        US_STOCK = 'US_STOCK', 'US Stock'
        OPTION = 'OPTION', 'Option'
        MUTUAL_FUND = 'MUTUAL_FUND', 'Mutual Fund'
        CASH = 'CASH', 'Cash Balance'
        OTHER = 'OTHER', 'Other'

    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='investments')
    asset_type = models.CharField(max_length=30, choices=AssetType.choices)
    name = models.CharField(max_length=160)
    symbol = models.CharField(max_length=40, blank=True)
    quantity = models.DecimalField(max_digits=16, decimal_places=4, default=Decimal('0'))
    buy_price = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    current_price = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    invested_amount = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    current_value = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    buy_date = models.DateField(default=timezone.now)
    broker_name = models.CharField(max_length=120, blank=True)
    category = models.CharField(max_length=120, blank=True)
    sector = models.CharField(max_length=120, blank=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-buy_date', '-created_at']

    def save(self, *args, **kwargs):
        market_assets = [self.AssetType.STOCK, self.AssetType.US_STOCK, self.AssetType.OPTION]
        if self.asset_type in market_assets and self.quantity and self.buy_price:
            self.invested_amount = self.quantity * self.buy_price
        if self.asset_type in market_assets and self.quantity and self.current_price:
            self.current_value = self.quantity * self.current_price
        if self.asset_type == self.AssetType.CASH:
            self.current_value = self.invested_amount
        super().save(*args, **kwargs)

    @property
    def profit_loss(self):
        return self.current_value - self.invested_amount

    def __str__(self):
        return self.name


class GoldInvestment(TimeStampedModel):
    class GoldType(models.TextChoices):
        DIGITAL = 'DIGITAL_GOLD', 'Digital Gold'
        PHYSICAL = 'PHYSICAL_GOLD', 'Physical Gold'

    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='gold_investments')
    gold_type = models.CharField(max_length=30, choices=GoldType.choices)
    gram = models.DecimalField(max_digits=16, decimal_places=4)
    buy_price = models.DecimalField(max_digits=16, decimal_places=2)
    current_price = models.DecimalField(max_digits=16, decimal_places=2)
    buy_date = models.DateField(default=timezone.now)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-buy_date']

    @property
    def invested_amount(self):
        return self.gram * self.buy_price

    @property
    def current_value(self):
        return self.gram * self.current_price

    def __str__(self):
        return f'{self.get_gold_type_display()} - {self.gram}g'


class FixedDeposit(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='fixed_deposits')
    bank_name = models.CharField(max_length=140)
    principal_amount = models.DecimalField(max_digits=16, decimal_places=2)
    interest_rate = models.DecimalField(max_digits=6, decimal_places=2)
    duration_months = models.PositiveIntegerField()
    start_date = models.DateField(default=timezone.now)
    maturity_date = models.DateField(null=True, blank=True)
    maturity_amount = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-start_date']

    def __str__(self):
        return f'FD - {self.bank_name}'


class RecurringDeposit(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='recurring_deposits')
    bank_name = models.CharField(max_length=140)
    monthly_deposit = models.DecimalField(max_digits=16, decimal_places=2)
    interest_rate = models.DecimalField(max_digits=6, decimal_places=2)
    duration_months = models.PositiveIntegerField()
    start_date = models.DateField(default=timezone.now)
    maturity_date = models.DateField(null=True, blank=True)
    maturity_amount = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-start_date']

    def __str__(self):
        return f'RD - {self.bank_name}'


class SIP(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='sips')
    fund_name = models.CharField(max_length=160)
    monthly_sip_amount = models.DecimalField(max_digits=16, decimal_places=2)
    expected_return = models.DecimalField(max_digits=6, decimal_places=2)
    duration_months = models.PositiveIntegerField()
    start_date = models.DateField(default=timezone.now)
    total_invested = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    estimated_future_value = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-start_date']

    def __str__(self):
        return self.fund_name


class Transaction(TimeStampedModel):
    class TransactionType(models.TextChoices):
        BUY = 'BUY', 'Buy'
        SELL = 'SELL', 'Sell'
        SIP = 'SIP', 'SIP'
        DEPOSIT = 'DEPOSIT', 'Deposit'
        WITHDRAW = 'WITHDRAW', 'Withdraw'
        PRICE_UPDATE = 'PRICE_UPDATE', 'Price Update'

    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='transactions')
    investment = models.ForeignKey(Investment, on_delete=models.SET_NULL, related_name='transactions', null=True, blank=True)
    transaction_type = models.CharField(max_length=30, choices=TransactionType.choices)
    amount = models.DecimalField(max_digits=16, decimal_places=2)
    units = models.DecimalField(max_digits=16, decimal_places=4, default=Decimal('0'))
    price = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    transaction_date = models.DateField(default=timezone.now)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-transaction_date', '-created_at']

    def __str__(self):
        return f'{self.transaction_type} - {self.amount}'


class Watchlist(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='watchlist')
    name = models.CharField(max_length=160)
    symbol = models.CharField(max_length=40)
    target_price = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    current_price = models.DecimalField(max_digits=16, decimal_places=2, default=Decimal('0'))
    alert_enabled = models.BooleanField(default=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['symbol']
        unique_together = ('portfolio', 'symbol')

    def __str__(self):
        return self.symbol


class PriceHistory(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='price_history')
    investment = models.ForeignKey(Investment, on_delete=models.CASCADE, related_name='price_history', null=True, blank=True)
    symbol = models.CharField(max_length=40)
    price = models.DecimalField(max_digits=16, decimal_places=2)
    recorded_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-recorded_at']

    def __str__(self):
        return f'{self.symbol} - {self.price}'


class Report(TimeStampedModel):
    class ReportType(models.TextChoices):
        MONTHLY = 'MONTHLY', 'Monthly'
        YEARLY = 'YEARLY', 'Yearly'
        CUSTOM = 'CUSTOM', 'Custom'

    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='reports')
    title = models.CharField(max_length=160)
    report_type = models.CharField(max_length=30, choices=ReportType.choices, default=ReportType.MONTHLY)
    period_start = models.DateField(null=True, blank=True)
    period_end = models.DateField(null=True, blank=True)
    summary = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Feedback(TimeStampedModel):
    class Status(models.TextChoices):
        NEW = 'NEW', 'New'
        REVIEWED = 'REVIEWED', 'Reviewed'
        CLOSED = 'CLOSED', 'Closed'

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='feedback')
    rating = models.PositiveSmallIntegerField(default=5)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Feedback {self.rating}/5 by {self.user.username}'


class Notification(TimeStampedModel):
    class Kind(models.TextChoices):
        INFO = 'INFO', 'Info'
        ALERT = 'ALERT', 'Alert'
        REPORT = 'REPORT', 'Report'
        SECURITY = 'SECURITY', 'Security'

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=160)
    message = models.TextField()
    kind = models.CharField(max_length=30, choices=Kind.choices, default=Kind.INFO)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Goal(TimeStampedModel):
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='goals')
    title = models.CharField(max_length=160)
    target_amount = models.DecimalField(max_digits=16, decimal_places=2)
    target_date = models.DateField()
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['target_date']

    def __str__(self):
        return self.title
