# nutrition-app

Next.js app for nutrition onboarding + Typeform webhook ingestion.

## Setup

```bash
cp .env.example .env.local
# fill values
npm run dev
```

## Typeform webhook

Endpoint:
- `POST /api/typeform/webhook`

Requirements:
- `TYPEFORM_SECRET` must match the secret configured in Typeform webhook signing.
- Uses `typeform-signature` header validation (HMAC-SHA256 base64, `sha256=<sig>`).

Behavior:
- Parses Typeform payload
- Extracts `email` and `phone_number` answer types when present
- Upserts `users` (by email if present, else by phone)
- Inserts raw payload into `onboarding_responses`

## Notes
- Ensure `users.phone` has a unique index (partial unique where not null) before relying on phone upserts.
