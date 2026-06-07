# iVis.app — production (Next.js + Supabase + Stripe)

Legal migration pathways to Europe. **Pay once per nationality → unlock all 30
destination portals** for that nationality. Real 2026 data: visa routes, costs,
salaries, going rates, qualification recognition, family, citizenship, a
take-home calculator and a saved checklist.

## What's inside

```
src/
  app/
    page.tsx                  Landing: hero + nationality/country selector
    portal/page.tsx           The portal — entitlement-gated (full vs preview+paywall)
    signin/page.tsx           Passwordless magic-link sign-in (Supabase)
    api/checkout/route.ts     Creates a Stripe session keyed to a nationality
    api/stripe/webhook/route.ts  Verifies Stripe signature → grants the nationality
    api/auth/callback/route.ts   Supabase magic-link callback
    layout.tsx, globals.css   Geist fonts + ported portal styles
  components/
    Selector.tsx              Two-step nationality → country picker (client)
    Paywall.tsx               €19.99 unlock button → /api/checkout (client)
    PortalClient.tsx          Hydrates sidebar scroll-spy, checklist, net-pay calc, print
  lib/
    portal-data.js            ALL data: 540 pairs + 10 composed layers (the portal brain)
    portal-render.ts          Pure server renderer: (nat, iso) → sidebar + content HTML
    supabase.ts               Browser / server / admin clients
    stripe.ts                 PER-NATIONALITY access model (hasNationality / grantNationality)
supabase/schema.sql           profiles, entitlements (per nationality), checklist, RLS
```

## The access model (important)

A single €19.99 payment grants a **nationality**, not a single guide. Owning
`ph` (Filipino) unlocks the full portal for all 30 destination countries. Access
is a row in `entitlements (user_id, nationality)`, written **only** by the
verified Stripe webhook (service role). The browser can never forge it: reads go
through RLS, writes never happen client-side.

Flow: pick nationality + country → free preview + paywall → Stripe Checkout →
webhook grants the nationality → portal unlocks for all 30 countries.

## Setup

1. **Install** (needs network/npm access):
   ```bash
   npm install
   ```
2. **Supabase**: create a project, run `supabase/schema.sql` in the SQL editor.
   Enable Email (magic link) auth. Copy the URL + anon key + service-role key.
3. **Stripe**: create a one-time **€19.99** price, copy its `price_...` id.
   Add a webhook endpoint → `/api/stripe/webhook` for `checkout.session.completed`,
   copy the signing secret.
4. **Env**: copy `.env.local.example` → `.env.local` and fill every value.
5. **Run**:
   ```bash
   npm run dev
   # in another terminal, forward Stripe webhooks locally:
   npm run stripe:listen
   ```

## Deploy

- Vercel (recommended): import the repo, set the same env vars, deploy.
- Point the Stripe webhook at `https://YOURDOMAIN/api/stripe/webhook`.
- Set `NEXT_PUBLIC_SITE_URL` to the production URL.

## Data integrity

`portal-data.js` is the same brain as the standalone portal: 540 nationality×
country pairs, each verified, with composed layers (country facts, city costs,
going rates / market pay, family reunification, citizenship, startup budget,
recognition, tax model). The renderer is a pure function, so the server output
matches the standalone exactly.

## Honesty guarantees kept in production

- Only legal pathways; strong anti-scam / anti-smuggler warnings (esp. Syria).
- Market pay is labelled as a benchmark, never as an official visa threshold.
- The net-pay calculator is labelled an estimate for a single person.
- Every figure points to an official source link.
