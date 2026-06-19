from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from math import pow
from datetime import timedelta

DISCLAIMER = 'This website is for educational and portfolio tracking purposes only. This is not financial advice.'


def money(value):
    return Decimal(value or 0).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)


def percent(value):
    return Decimal(value or 0).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)


def fd_maturity(principal, annual_rate, months):
    principal = Decimal(principal or 0)
    annual_rate = Decimal(annual_rate or 0)
    months = int(months or 0)
    if principal <= 0 or months <= 0:
        return money(0)
    years = Decimal(months) / Decimal(12)
    amount = principal * Decimal(pow(float(1 + annual_rate / Decimal(100) / Decimal(4)), float(4 * years)))
    return money(amount)


def rd_maturity(monthly_deposit, annual_rate, months):
    monthly_deposit = Decimal(monthly_deposit or 0)
    annual_rate = Decimal(annual_rate or 0)
    months = int(months or 0)
    if monthly_deposit <= 0 or months <= 0:
        return money(0)
    monthly_rate = annual_rate / Decimal(100) / Decimal(12)
    if monthly_rate == 0:
        return money(monthly_deposit * months)
    amount = monthly_deposit * (((Decimal(1) + monthly_rate) ** months - Decimal(1)) / monthly_rate)
    return money(amount)


def sip_future_value(monthly_sip, expected_return, months):
    monthly_sip = Decimal(monthly_sip or 0)
    expected_return = Decimal(expected_return or 0)
    months = int(months or 0)
    if monthly_sip <= 0 or months <= 0:
        return money(0)
    monthly_rate = expected_return / Decimal(100) / Decimal(12)
    if monthly_rate == 0:
        return money(monthly_sip * months)
    amount = monthly_sip * (((Decimal(1) + monthly_rate) ** months - Decimal(1)) / monthly_rate) * (Decimal(1) + monthly_rate)
    return money(amount)


def add_months_approx(start_date, months):
    if not start_date or not months:
        return None
    return start_date + timedelta(days=int(months) * 30)


def risk_score(asset_allocation, sector_allocation):
    stock_pct = Decimal(asset_allocation.get('STOCK', 0)) + Decimal(asset_allocation.get('US_STOCK', 0)) + Decimal(asset_allocation.get('OPTION', 0))
    top_sector_pct = max([Decimal(v) for v in sector_allocation.values()] or [Decimal(0)])
    score = Decimal(35) + (stock_pct * Decimal('0.45')) + (top_sector_pct * Decimal('0.20'))
    return int(min(max(score, Decimal(1)), Decimal(100)))


def diversification_score(asset_allocation, sector_allocation):
    asset_count = len([v for v in asset_allocation.values() if Decimal(v) > 0])
    sector_count = len([v for v in sector_allocation.values() if Decimal(v) > 0])
    return min(100, int(asset_count * 18 + sector_count * 8))


def portfolio_summary(portfolio):
    total_invested = Decimal(0)
    current_value = Decimal(0)
    allocation_amounts = defaultdict(Decimal)
    sector_amounts = defaultdict(Decimal)
    monthly_amounts = defaultdict(Decimal)
    table = []

    for item in portfolio.investments.all():
        invested = money(item.invested_amount)
        current = money(item.current_value)
        pnl = money(current - invested)
        pnl_pct = percent((pnl / invested * 100) if invested else 0)
        total_invested += invested
        current_value += current
        allocation_amounts[item.asset_type] += current
        if item.sector:
            sector_amounts[item.sector] += current
        monthly_amounts[item.buy_date.strftime('%Y-%m')] += invested
        table.append({
            'id': item.id,
            'type': item.asset_type,
            'name': item.name,
            'symbol': item.symbol,
            'invested': float(invested),
            'current_value': float(current),
            'profit_loss': float(pnl),
            'profit_loss_percentage': float(pnl_pct),
        })

    for item in portfolio.gold_investments.all():
        invested = money(item.invested_amount)
        current = money(item.current_value)
        pnl = money(current - invested)
        pnl_pct = percent((pnl / invested * 100) if invested else 0)
        total_invested += invested
        current_value += current
        allocation_amounts['GOLD'] += current
        monthly_amounts[item.buy_date.strftime('%Y-%m')] += invested
        table.append({
            'id': item.id, 'type': item.gold_type, 'name': 'Gold', 'symbol': 'GOLD',
            'invested': float(invested), 'current_value': float(current),
            'profit_loss': float(pnl), 'profit_loss_percentage': float(pnl_pct),
        })

    for item in portfolio.fixed_deposits.all():
        invested = money(item.principal_amount)
        current = money(item.maturity_amount or fd_maturity(item.principal_amount, item.interest_rate, item.duration_months))
        pnl = money(current - invested)
        total_invested += invested
        current_value += current
        allocation_amounts['FD'] += current
        monthly_amounts[item.start_date.strftime('%Y-%m')] += invested
        table.append({
            'id': item.id, 'type': 'FD', 'name': item.bank_name, 'symbol': 'FD',
            'invested': float(invested), 'current_value': float(current),
            'profit_loss': float(pnl), 'profit_loss_percentage': float(percent((pnl / invested * 100) if invested else 0)),
        })

    for item in portfolio.recurring_deposits.all():
        invested = money(item.monthly_deposit * item.duration_months)
        current = money(item.maturity_amount or rd_maturity(item.monthly_deposit, item.interest_rate, item.duration_months))
        pnl = money(current - invested)
        total_invested += invested
        current_value += current
        allocation_amounts['RD'] += current
        monthly_amounts[item.start_date.strftime('%Y-%m')] += invested
        table.append({
            'id': item.id, 'type': 'RD', 'name': item.bank_name, 'symbol': 'RD',
            'invested': float(invested), 'current_value': float(current),
            'profit_loss': float(pnl), 'profit_loss_percentage': float(percent((pnl / invested * 100) if invested else 0)),
        })

    for item in portfolio.sips.all():
        invested = money(item.total_invested or item.monthly_sip_amount * item.duration_months)
        current = money(item.estimated_future_value or sip_future_value(item.monthly_sip_amount, item.expected_return, item.duration_months))
        pnl = money(current - invested)
        total_invested += invested
        current_value += current
        allocation_amounts['SIP'] += current
        monthly_amounts[item.start_date.strftime('%Y-%m')] += invested
        table.append({
            'id': item.id, 'type': 'SIP', 'name': item.fund_name, 'symbol': 'SIP',
            'invested': float(invested), 'current_value': float(current),
            'profit_loss': float(pnl), 'profit_loss_percentage': float(percent((pnl / invested * 100) if invested else 0)),
        })

    profit_loss = money(current_value - total_invested)
    profit_loss_percentage = percent((profit_loss / total_invested * 100) if total_invested else 0)

    allocation_pct = {
        key: float(percent((value / current_value * 100) if current_value else 0))
        for key, value in allocation_amounts.items()
    }
    sector_pct = {
        key: float(percent((value / current_value * 100) if current_value else 0))
        for key, value in sector_amounts.items()
    }

    sorted_months = sorted(monthly_amounts.items())
    monthly_chart = [{'month': month, 'amount': float(money(amount))} for month, amount in sorted_months]
    growth = []
    running = Decimal(0)
    for month, amount in sorted_months:
        running += amount
        growth.append({'month': month, 'value': float(money(running))})

    return {
        'disclaimer': DISCLAIMER,
        'portfolio_id': portfolio.id,
        'portfolio_name': portfolio.name,
        'total_invested': float(money(total_invested)),
        'current_value': float(money(current_value)),
        'profit_loss': float(profit_loss),
        'profit_loss_percentage': float(profit_loss_percentage),
        'today_gain_loss': 0,
        'asset_allocation': allocation_pct,
        'sector_allocation': sector_pct,
        'monthly_investment_chart': monthly_chart,
        'portfolio_growth_chart': growth,
        'stock_wise_profit_loss_table': table,
        'risk_score': risk_score(allocation_pct, sector_pct),
        'diversification_score': diversification_score(allocation_pct, sector_pct),
        'goal_tracking': [],
    }
