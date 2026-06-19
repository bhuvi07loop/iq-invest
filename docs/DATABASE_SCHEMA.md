# Database Schema

Main entities:

- User: Django built-in auth user.
- Profile: full name, phone, risk type, currency, avatar, theme, notifications.
- Portfolio: user-owned portfolio.
- Investment: stocks, mutual funds, cash, other.
- GoldInvestment: digital/physical gold.
- FixedDeposit: bank, principal, rate, duration, maturity.
- RecurringDeposit: bank, monthly amount, rate, duration, maturity.
- SIP: fund, monthly SIP, expected return, duration, future value.
- Transaction: buy/sell/deposit/update logs.
- Watchlist: symbol, current price, target price, alert.
- PriceHistory: historical price snapshots.
- Report: saved report summary.
- Feedback: user feedback.
- Notification: in-app alerts.
- Goal: target amount and target date.

The exact fields are in `backend/core/models.py`.
