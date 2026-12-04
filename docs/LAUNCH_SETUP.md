# Launch setup

A checklist of everything outside the code that must be set before CoachNotes takes real payments.

## 1. Server secrets

Set these in **Lovable → Project Settings → Secrets**. Never put their values in the repo or in browser code.

| Secret | Used by | What it is |
|---|---|---|
| `SUPABASE_URL` | server Supabase clients, Stripe webhook | Your Supabase project URL. Lovable Cloud usually sets it for you. |
| `SUPABASE_PUBLISHABLE_KEY` | auth middleware for server functions | Supabase publishable (anon) key. Usually set by Lovable Cloud. |
| `SUPABASE_SERVICE_ROLE_KEY` | Stripe webhook (to change a user's plan) | Supabase service role / secret key. Server only, it bypasses row-level security. Usually set by Lovable Cloud; check that it is there. |
| `STRIPE_SECRET_KEY` | checkout, Stripe webhook | Stripe Dashboard → Developers → API keys → Secret key (`sk_live_...` in live mode). |
| `STRIPE_PRICE_ID` | checkout | The ID of the monthly Pro price (`price_...`), from Stripe → Product catalog. |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook | The signing secret (`whsec_...`) shown after you create the webhook endpoint (step 2). |

If a secret the webhook needs is missing, the webhook returns HTTP 500 and logs which secret is missing. Stripe then retries the event for up to 3 days, so nothing is lost once you add it.

## 2. Stripe webhook

In Stripe Dashboard → Developers → Webhooks, add an endpoint:

- **URL:** `https://<your-domain>/api/public/stripe-webhook`
- **Events to send:**
  - `checkout.session.completed` (turns Pro on after payment)
  - `customer.subscription.updated` (Pro on when active/trialing, off when past due, unpaid, etc.)
  - `customer.subscription.deleted` (turns Pro off when the subscription ends)

Copy the endpoint's signing secret into `STRIPE_WEBHOOK_SECRET`.

Do this once in test mode and once in live mode: each mode has its own keys, price ID and webhook secret.

## 3. Supabase Auth redirect URLs

In Supabase → Authentication → URL Configuration:

- Set **Site URL** to your production domain.
- Add `https://<your-domain>/reset-password` to **Redirect URLs** (needed for the password reset email link). Add your preview domain too if you test there.

## 4. Database migrations

Lovable does not apply the SQL files in `supabase/migrations/` from GitHub. Apply any new ones yourself, in filename order.
