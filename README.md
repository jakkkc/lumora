# Lumora

Stays, rides and tours on the Kenyan coast. Guests send a request; the team confirms it from the admin area at `/admin`.

Built with Next.js, Supabase and Tailwind CSS.

## Setup

Create `.env.local` with:

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project address |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Phone notifications, public key |
| `VAPID_PRIVATE_KEY` | Phone notifications, private key |
| `VAPID_SUBJECT` | Phone notifications, contact address |
| `NOTIFY_SECRET` | Protects `/api/push` (at least 20 characters) |

The last four are only needed for notifications.

The database schema is kept in Supabase, not in this repository.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```
