<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Data is read/written from the browser with the Supabase client + React Query (src/lib/data.ts); RLS enforces ownership. why: simple app, RLS is the security boundary.
- Protected pages live under src/routes/_authenticated/ (ssr:false gate, redirects to /login); profile comes from route context via useSession(). why: session lives in browser storage.
- Admin = profiles.is_admin (user's choice), editable only via SQL; the free 3-client limit is also enforced by a DB trigger. why: client checks can be bypassed.
- Plan limits live in src/lib/plan.ts (canAddClient); why: one tested source for the free-tier rule.

- Stripe billing is BYO keys (user's choice): checkout is a server fn (src/lib/billing.functions.ts), webhook is /api/public/stripe-webhook (signature-verified); secrets STRIPE_SECRET_KEY, STRIPE_PRICE_ID, STRIPE_WEBHOOK_SECRET. why: new Supabase Edge Functions are blocked on this TanStack stack.
- start.ts functionMiddleware attaches the Supabase bearer token (src/lib/attach-auth.ts). why: requireSupabaseAuth server fns need it.
