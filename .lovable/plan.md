# Connect CoachNotes to Supabase

## What changes for coaches
- Sign up, log in and log out work with real email + password accounts.
- Anyone not logged in who opens Clients, a client page, Account, Plans/Upgrade or Admin is sent to Log in.
- Clients and notes are saved for real and private to each coach.
- On Free, adding a 4th client is blocked (button off + "Upgrade to Pro" message), and the database refuses it too.
- Admin page shows all users, only for admins; everyone else is sent back to Clients.

## SQL migration (one migration)
```text
profiles  id (= auth user id, cascade delete), email, plan text default 'free',
          is_admin boolean default false, created_at
clients   id, owner_id, name, email, phone, created_at
notes     id, client_id (-> clients, cascade delete), owner_id, text, created_at
```
- Trigger on new auth user: creates their profile row automatically.
- Grants for signed-in users only (no anonymous access) + row-level security on all three tables.
- profiles: a user reads only their own row; admins read all rows (through a security-definer `is_admin()` function so policies don't loop). Users cannot change `plan` or `is_admin` themselves (no update grant on those columns), so no one can make themselves admin or Pro.
- clients / notes: owner-only read, add, edit, delete (`owner_id = auth.uid()`); a note can only be attached to a client you own.
- Free-limit trigger on clients: rejects a 4th client when the owner's plan is 'free'.

## Files
- `src/lib/auth.tsx` (new): session listener + current profile.
- `src/components/auth-form.tsx`: real sign up / log in, error messages, "check your email" after sign up.
- `src/components/site-header.tsx`: real Log out, show Admin link only for admins.
- `src/routes/_authenticated.tsx` (new layout guard) and move dashboard, clients.$clientId, account, admin under it (URLs stay the same).
- `src/routes/dashboard.tsx`, `src/routes/clients.$clientId.tsx`: load/save from Supabase.
- `src/routes/admin.tsx`: list profiles; non-admins redirected.
- `src/routes/account.tsx`, `src/routes/pricing.tsx`: show real email and plan; plan switch stays a demo-only notice (no payments).
- `src/lib/store.tsx`, `src/lib/mock-data.ts`: removed / mock users dropped.
- `src/lib/plan.ts` keeps `canAddClient`; its test stays.
- `src/start.ts`: add the auth header middleware if server functions need it.
- AGENTS.md + project memory: drop the "front end only" rule.

## Field differences from today's screens
Your table list has no client "goal" and notes have just "text" (no title). The UI will drop goal and note titles to match. Say if you want them kept as extra columns.

## What I need from you
1. Confirm whether new accounts must confirm their email first (Supabase default: yes). If you want instant login, turn off "Confirm email" in Supabase → Authentication → Providers → Email.
2. After you sign up, make yourself admin in the Supabase SQL editor:
   `update public.profiles set is_admin = true where email = 'you@example.com';`
3. Approve the migration when prompted.
