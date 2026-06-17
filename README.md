# DailyBrief — Personal Profile & Daily Email App (Frontend Demo)

Frontend-only MVP prototype for a **personal profile + daily email** web app. Built to showcase the planned full-stack product using **Next.js**, **Supabase**, and **Stripe**.

## Features

### User Profile System
- Edit display name, username, headline, bio, location, website
- Public profile page at `/u/:username`
- Subscriber signup form (demo)

### Daily Email
- Schedule settings (frequency, send time, timezone)
- Topic selection and email content preview
- Email history with open/click stats
- Enable/pause toggle

### Stripe Billing (UI)
- Free, Pro, and Studio plan comparison
- Subscription upgrade flow (mock)
- Payment method display

### Dashboard
- Subscriber count and email analytics
- Recent sends and quick actions

## Demo Login

| Email | Password |
|-------|----------|
| alex@example.com | demo123 |

## Production Stack (Planned)

| Layer | Technology |
|-------|------------|
| Framework | Next.js |
| Auth & DB | Supabase |
| Payments | Stripe |
| Email | Resend / SendGrid |
| Hosting | Vercel |

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

```bash
npm run build
npm run preview
```

## MVP Scope (6 weeks)

1. Supabase auth and user profiles
2. Public profile pages
3. Daily email scheduling and delivery
4. Subscriber management
5. Stripe subscription checkout
6. Email analytics dashboard

## License

Private — demo prototype for full-stack developer proposal.
