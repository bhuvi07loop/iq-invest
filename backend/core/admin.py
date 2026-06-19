from django.contrib import admin
from .models import (
    Feedback, FixedDeposit, Goal, GoldInvestment, Investment, Notification, Portfolio,
    PriceHistory, Profile, RecurringDeposit, Report, SIP, Transaction, Watchlist,
)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'full_name', 'risk_type', 'theme')
    search_fields = ('user__username', 'user__email', 'full_name')


@admin.register(Portfolio)
class PortfolioAdmin(admin.ModelAdmin):
    list_display = ('name', 'user', 'base_currency', 'created_at')
    search_fields = ('name', 'user__username')


@admin.register(Investment)
class InvestmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'asset_type', 'symbol', 'invested_amount', 'current_value', 'portfolio')
    list_filter = ('asset_type', 'sector')
    search_fields = ('name', 'symbol')


admin.site.register(GoldInvestment)
admin.site.register(FixedDeposit)
admin.site.register(RecurringDeposit)
admin.site.register(SIP)
admin.site.register(Transaction)
admin.site.register(Watchlist)
admin.site.register(PriceHistory)
admin.site.register(Report)
admin.site.register(Feedback)
admin.site.register(Notification)
admin.site.register(Goal)
