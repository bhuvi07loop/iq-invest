# Common Errors

## CORS blocked

Set backend `.env`:

```env
CORS_ALLOWED_ORIGINS=http://localhost:3000
CSRF_TRUSTED_ORIGINS=http://localhost:3000
```

## JWT 401

Make sure frontend sends:

```http
Authorization: Bearer <access_token>
```

## Google token invalid

`GOOGLE_CLIENT_ID` and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` must match.

## PostgreSQL error

Check `DATABASE_URL`, database username/password, and hosting status.

## Vercel env not updated

Redeploy frontend after changing `NEXT_PUBLIC_` variables.
