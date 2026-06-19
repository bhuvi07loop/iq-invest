# IQ's Invest UI Redesign Notes

This version includes the requested UI/UX changes:

1. Font changed to Roboto-style comfortable sans-serif.
2. Logout clears tokens and redirects to `/login`.
3. Dashboard sections reveal/popup smoothly when scrolling.
4. Light theme uses white + yellow.
5. Dark theme uses true black, not dark blue.
6. App icon changed to a puppy outline icon with black background.
7. App name is standardized as `IQ's Invest`.

Important files changed:

- `frontend/app/globals.css`
- `frontend/app/layout.tsx`
- `frontend/app/page.tsx`
- `frontend/app/login/page.tsx`
- `frontend/app/signup/page.tsx`
- `frontend/app/dashboard/page.tsx`
- `frontend/components/AppShell.tsx`
- `frontend/components/Logo.tsx`
- `frontend/components/ThemeToggle.tsx`
- `frontend/components/Reveal.tsx`
- `frontend/context/ThemeContext.tsx`
- `frontend/public/puppy-icon.svg`
- `frontend/app/icon.svg`

Run frontend:

```powershell
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Run backend:

```powershell
cd backend
.\venv\Scripts\Activate.ps1
python manage.py runserver
```
