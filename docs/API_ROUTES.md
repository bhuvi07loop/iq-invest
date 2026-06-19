# API Routes

Base URL: `/api/`

## Auth

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register/` | Create account |
| POST | `/auth/login/` | JWT login |
| POST | `/auth/token/refresh/` | Refresh token |
| POST | `/auth/google/` | Google OAuth credential login |
| POST | `/auth/password-reset/` | Request password reset |
| POST | `/auth/password-reset/confirm/` | Confirm reset |
| GET/PATCH | `/auth/me/` | Get/update profile |

## Portfolio

| Endpoint | Methods |
|---|---|
| `/portfolios/` | GET, POST, PATCH, DELETE |
| `/investments/` | GET, POST, PATCH, DELETE |
| `/gold/` | GET, POST, PATCH, DELETE |
| `/fixed-deposits/` | GET, POST, PATCH, DELETE |
| `/recurring-deposits/` | GET, POST, PATCH, DELETE |
| `/sips/` | GET, POST, PATCH, DELETE |
| `/transactions/` | GET, POST, PATCH, DELETE |
| `/watchlist/` | GET, POST, PATCH, DELETE |
| `/reports/` | GET, POST, PATCH, DELETE |
| `/feedback/` | GET, POST |
| `/notifications/` | GET, POST, PATCH |
| `/goals/` | GET, POST, PATCH, DELETE |

## Analytics

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/portfolio-summary/?portfolio=<id>` | Dashboard totals/charts |
| GET | `/reports/export/?format=pdf` | PDF export |
| GET | `/reports/export/?format=csv` | CSV export |
| GET | `/reports/export/?format=xlsx` | Excel export |
| GET | `/live-price/?symbol=TCS` | Optional live price |
| GET | `/ai/explain/` | Educational portfolio explanation |
