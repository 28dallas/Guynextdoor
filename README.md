# GuyNextDoor

GuyNextDoor is a discreet, high-end marketplace that connects verified female Sponsors with verified male Talent. The product is built around privacy-first discovery, paid profile unlocks, private realtime chat, and proximity-based hourly meetup billing.

## Product Principles

- **Discretion by default:** signed media URLs, gated galleries, restricted chats, anti-copy UI controls, and database policies that assume private content should stay private.
- **Verified access:** every account is role-bound and blocked from core marketplace actions until identity verification is complete.
- **Paid intent:** Sponsors unlock Talent profiles before seeing full galleries or starting chat.
- **Location-aware billing:** active meetups use geospatial proximity checks to bill additional hours only while both parties remain within the configured radius.
- **Role separation:** Sponsors and Talent have different dashboards, actions, visibility rules, and revenue flows.

## Stack

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS
- **Backend:** Supabase Auth, PostgreSQL, Row Level Security, Realtime
- **Storage:** Supabase Storage with short-lived signed URLs
- **Geospatial:** PostgreSQL PostGIS geography columns and distance functions
- **Automation:** Supabase Edge Function for recurring proximity billing

## Core Flows

1. **Onboarding and verification**
   - Users choose a role: Sponsor or Talent.
   - A profile record is created in Supabase.
   - KYC upload state blocks marketplace access until `profiles.is_verified = true`.

2. **Sponsor discovery**
   - Sponsors browse a curated Talent feed.
   - Locked profiles show three preview images and limited details.
   - Unlocking a profile creates a `profile_unlocks` record.

3. **Private unlock and chat**
   - Full profile details and gallery images are visible only after purchase.
   - Chat routes validate that the Sponsor has unlocked the Talent profile.
   - Supabase Realtime powers message updates.

4. **Meetup tracking and billing**
   - A paid first hour creates an `active_meetups` record.
   - Foreground geolocation updates each participant's latest coordinates.
   - A scheduled Edge Function checks active meetups every 15 minutes and bills additional full hours when both devices remain inside the radius.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for privileged billing and signed URL operations |
| `NEXT_PUBLIC_SITE_URL` | Local or deployed app URL |
| `NEXT_PUBLIC_PROXIMITY_RADIUS_METERS` | Meetup billing radius, default `50` |

## Database Setup

Run the SQL in [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) from the Supabase SQL editor or via the Supabase CLI:

```bash
supabase db push
```

The migration creates:

- role and tier enums
- profile, boost, unlock, wallet, media, message, meetup, and location tables
- PostGIS extension
- RLS policies for role-based access
- helper functions for public previews and unlock checks

## Edge Function

The billing worker lives in [`supabase/functions/proximity-billing/index.ts`](supabase/functions/proximity-billing/index.ts). Deploy it with:

```bash
supabase functions deploy proximity-billing
```

Schedule it every 15 minutes with Supabase cron or an external scheduler. The function:

- loads active meetups
- compares latest Sponsor and Talent coordinates with `ST_DWithin`
- deducts the Sponsor wallet
- credits the Talent wallet
- advances `last_billing_cycle`

## Privacy Notes

Browser-only screenshot prevention is limited by platform rules. This scaffold includes anti-selection, drag prevention, and protected media wrappers for the web UI. Native wrapper apps should additionally set Android `FLAG_SECURE` and equivalent iOS capture protections for chats and galleries.

## Current Implementation Status

- [x] Next.js App Router scaffold
- [x] Luxury theme and protected media UI
- [x] Sponsor discovery with three-photo locked previews
- [x] Talent dashboard and boost package UI
- [x] KYC status gate
- [x] Supabase browser/server clients
- [x] SQL schema with RLS policies
- [x] Realtime chat route gated by unlock status
- [x] Foreground geolocation service
- [x] Proximity billing Edge Function
- [ ] Provider integration for Persona, Stripe Identity, or AWS Rekognition
- [ ] Payment processor integration for wallet top-ups and boost purchases
- [ ] Production native wrapper screenshot flags

## Security Checklist Before Production

- Replace mock KYC states with a real verification provider webhook.
- Move all wallet mutations into audited database functions or Edge Functions.
- Enable Supabase leaked password protection and MFA for admins.
- Use private Supabase Storage buckets only.
- Keep signed gallery URLs at five minutes or less.
- Add abuse reporting, emergency stop, and meetup cancellation flows.
- Complete legal review for marketplace, payment, verification, and location tracking policies in every supported region.
