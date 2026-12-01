# Environment variables

Names only. Do not put real values in this file.

| Name | Used in | Required | What fails without it |
|---|---|---|---|
| DATABASE_URL | src/lib/prisma.ts, prisma/seed.ts | Required | Database and login |
| JWT_SECRET | src/lib/auth/jwt.ts, src/lib/auth/tokens.ts | Required | Login sessions |
| JWT_REFRESH_SECRET | src/lib/auth/jwt.ts | Required | Login sessions |
| CSRF_SECRET | src/lib/auth/csrf.ts | Required | Login and admin actions that check CSRF |
| JWT_EXPIRES_IN | src/lib/auth/jwt.ts | Optional | Defaults to 1 day |
| JWT_REFRESH_EXPIRES_IN | src/lib/auth/jwt.ts | Optional | Defaults to 7 days |
| WEBAUTHN_ORIGIN | src/lib/auth/webauthn.ts | Optional | Passkeys use APP_URL, then localhost |
| WEBAUTHN_RP_ID | src/lib/auth/webauthn.ts | Optional | Passkeys use the site hostname |
| ADMIN_BOOTSTRAP_EMAIL | prisma/seed.ts | Optional | Seed uses a default admin email |
| ADMIN_BOOTSTRAP_PASSWORD | prisma/seed.ts | Required for seed only | Seed cannot create the admin |
| ADMIN_BOOTSTRAP_FIRST_NAME | prisma/seed.ts | Optional | Seed uses a default first name |
| ADMIN_BOOTSTRAP_LAST_NAME | prisma/seed.ts | Optional | Seed uses a default last name |
| CLOUDINARY_CLOUD_NAME | src/lib/cloudinary.ts, src/app/api/admin/assets/route.ts | Recommended | Image and file uploads |
| CLOUDINARY_API_KEY | src/lib/cloudinary.ts, src/app/api/admin/assets/route.ts | Recommended | Image and file uploads |
| CLOUDINARY_API_SECRET | src/lib/cloudinary.ts, src/app/api/admin/assets/route.ts | Recommended | Image and file uploads |
| EMAIL_USER | src/lib/email.ts | Optional | Outgoing email |
| EMAIL_PASSWORD | src/lib/email.ts | Optional | Outgoing email, if EMAIL_APP_PASSWORD is also empty |
| EMAIL_APP_PASSWORD | src/lib/email.ts | Optional | Outgoing email, if EMAIL_PASSWORD is also empty |
| EMAIL_FROM | src/lib/email.ts | Optional | From address falls back to EMAIL_USER |
| ADMIN_EMAIL | src/lib/email.ts | Optional | Admin notices use a default address |
| APP_URL | src/lib/auth/tokens.ts, src/lib/auth/webauthn.ts | Recommended | Links in auth emails and passkeys use localhost |
| NEXT_PUBLIC_SITE_URL | src/app/layout.tsx | Optional | Metadata uses the public site address |
| NEXT_PUBLIC_BASE_URL | src/app/(site)/news/[slug]/page.tsx | Optional | News share links use the public site address |

The running app also reads NODE_ENV. One local script reads USERPROFILE. Those are system variables and are not listed in .env.example.

Startup checks DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET, and CSRF_SECRET together. One server log lists every missing required name. It does not print values.

## Deploying to Vercel

Set every required name for the Preview environment. Set the same names for Production if that environment is used. Recommended names should be set too when uploads or public links are needed.

After any change in the Vercel dashboard, redeploy the site. A saved variable is not picked up by a deployment that is already built.
