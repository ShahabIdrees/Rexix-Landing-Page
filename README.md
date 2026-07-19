# Rexix Landing

Public marketing site for Rexix — waitlist, beta requests, and a hero that previews the mobile app in iOS device frames.

## Quick start

```bash
cd rexix-landing
cp .env.example .env.local
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8359

npm install
npm run dev   # http://localhost:3002
```

## Backend (required for forms)

In `rexix-api-backend`:

```bash
cd app
python manage.py migrate   # applies 0025_marketing_leads
uvicorn main:app --reload --port 8359
```

### Marketing API

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/v1/marketing/waitlist` | Join waitlist |
| `POST` | `/api/v1/marketing/beta-request` | Beta program application |
| `GET` | `/api/v1/marketing/stats` | Public social-proof counts |

The landing page calls these through a Next.js BFF at `/api/marketing/*` (no CORS hassle).

## Hero design notes

- Dark Figma-inspired aesthetic (coral accent `#FF4757`)
- Pitch headline instead of the large review quote from the Make file
- Three iPhone frames: home feed, review detail, product page — UI mirrored from the React Native app
