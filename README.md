# CoachNotes — practice rescue of an AI-built app

> **Practice project, not client work.** I built this coaching app with Lovable the way a non-technical founder would, added 6 typical "quick fix" mistakes AI tools make after many prompts, then audited and fixed it.

**Live demo:** https://coachnotes-demo.lovable.app

## The app
Coaches keep a private list of clients and session notes. Free plan (3 clients) and Pro ($9/month with Stripe Checkout).

## Before → after (tested)
| Check | Before | After |
|---|---|---|
| Visitor not logged in reads private notes | yes | refused |
| User gives himself Pro or admin | yes | refused |
| Fake payment message | accepted | refused (signature checked) |
| Cancelled subscription | stays Pro | back to Free |
| Free plan limit | screen only | enforced by the database |
| Missing payment secret | silent failure | clear error + setup guide |
| Password reset / legal pages | missing | added |

## How it was fixed
- Separate branch, one commit per fix, reviewed, then merged (the `planted-bugs` branch shows the "before" state; the key in it is fake).
- All 6 Critical issues fixed and re-tested with the same database tests as before (rolled back after running).
- Stripe webhook tested with 8 signed test events (fake secrets, no real account).
- Build passing, TypeScript 0 errors.

## Demo notes
- Stripe is not connected in this demo (it needs the owner's own Stripe account).
- The `.env` file holds only public values (Supabase URL + publishable key). Data safety comes from Row Level Security, not from hiding these.
- Setup for a real launch: docs/LAUNCH_SETUP.md

## Stack
Lovable · React · TanStack Start · TypeScript · Tailwind · Supabase (Postgres, RLS, Auth) · Stripe Checkout + webhooks · Claude Code

Built by Mustapha Naia — I build, fix and launch web and mobile apps made with AI tools.
