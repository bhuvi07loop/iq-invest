# Deployment

## Render Backend

Root directory: `backend`

Build command:

```bash
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate
```

Start command:

```bash
gunicorn iqsinvest_backend.wsgi:application
```

Environment variables:

```env
SECRET_KEY=your-secret
DEBUG=False
DATABASE_URL=postgresql://...
ALLOWED_HOSTS=your-backend.onrender.com
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
CSRF_TRUSTED_ORIGINS=https://your-frontend.vercel.app,https://your-backend.onrender.com
GOOGLE_CLIENT_ID=your-google-client-id
MARKET_API_KEY=optional
FRONTEND_URL=https://your-frontend.vercel.app
```

## Vercel Frontend

Root directory: `frontend`

Environment variables:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend.onrender.com/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
```

## Google OAuth

Google Cloud Console → Credentials → OAuth Client ID.

Authorized JavaScript origins:

- `http://localhost:3000`
- Your Vercel URL

Use the same client ID in frontend and backend env.
