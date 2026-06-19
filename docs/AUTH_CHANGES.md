# Auth Changes — Username/Password Only

## What changed

- **Google login removed** from login page and signup page
- **"Get Started" button** on the landing page now opens an Instagram-style popup modal
  - Step 1: Choose "Sign up with username"
  - Step 2: Enter full name (optional), username, email (optional), password → creates account and redirects to dashboard
- **Login page** now only has username + password fields (no Google button)
- **Signup page** at `/signup` still works the same way with username + password
- `@react-oauth/google` package removed from `package.json`
- `GoogleOAuthProvider` removed from `Providers.tsx`
- `googleLogin` removed from `AuthContext.tsx`

## How cross-device sync works

All user data (investments, portfolio, watchlist, etc.) is stored on the **Django backend server**, not in the browser. When a user logs in with the same username and password on any device (phone, tablet, desktop), they see all their data automatically — no extra setup needed.

## Email is optional

Since users pick a username+password like Instagram, email is optional. If not provided, a placeholder email `username@iqs.local` is used so the Django backend (which requires an email field) doesn't reject the signup. Users can update their email later from the Profile page.
