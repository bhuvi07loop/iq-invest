# IQ's Invest — Advanced Investment Portfolio Website

A professional full-stack final-year level portfolio project for tracking investments, portfolio value, profit/loss, SIPs, FD/RD, gold, stocks, watchlist, analytics, reports, feedback, and notifications.

> **Important disclaimer used across the app:**  
> This website is for educational and portfolio tracking purposes only. This is not financial advice.

## Tech Stack

- **Frontend:** Next.js App Router + TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Backend:** Django + Django REST Framework
- **Database:** PostgreSQL
- **Auth:** Django Auth + JWT + Google OAuth token verification
- **Reports:** CSV, Excel, PDF
- **Deployment:** Vercel frontend + Render/Railway backend

## Phase 1 — Architecture

```text
iqs-invest/
├── backend/
│   ├── core/
│   │   ├── services/
│   │   │   ├── calculations.py
│   │   │   └── exporters.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── permissions.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── iqsinvest_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── Procfile
│   └── render.yaml
├── frontend/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── package.json
└── docs/
```

## Phase 1 Setup Commands

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

macOS/Linux:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Open:

- Frontend: `http://localhost:3000`
- Backend API: `http://127.0.0.1:8000/api/`
- Django Admin: `http://127.0.0.1:8000/admin/`

## Phase 2 — Backend

Backend includes Django models, serializers, viewsets, JWT auth, Google token verification, portfolio calculations, PDF/CSV/Excel exports, feedback and notifications.

## Phase 3 — Frontend

Frontend includes landing page, auth pages, protected dashboard, add investment form, portfolio table, watchlist, analytics, calculators, reports, profile, settings, feedback, desktop sidebar and mobile bottom navigation.

## Phase 4 — Deployment

See `docs/DEPLOYMENT.md`, `docs/COMMON_ERRORS.md`, and `docs/TESTING_CHECKLIST.md`.

## Important

This is a strong working starter project, not licensed financial advice software. Keep all AI/analytics explanations educational only.
