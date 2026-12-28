# Cloudinote

Cloudinote is a responsive React note-taking app backed by Supabase Auth, PostgreSQL, Realtime, and private Supabase Storage for drawing images. It includes a rich-text editor, folders and tags, favorites and pins, private notes, a recycle bin, tasks, reminders, drawing notes, and offline-aware note saving.

## Run locally

1. Install Node.js 20.19 or newer (or Node.js 22).
2. Create a Supabase project and run `supabase/migrations/202612280001_initial_schema.sql` in the Supabase SQL Editor (or apply it with the Supabase CLI).
3. Copy `.env.example` to `.env.local` and set:
   - `VITE_SUPABASE_URL` to the project URL.
   - `VITE_SUPABASE_ANON_KEY` to the project publishable/anon key. Never put a service-role key in the browser app.
4. In Supabase Auth, configure the site URL and redirect URLs for your local origin and deployed Vercel domain. Configure email delivery/confirmation as appropriate.
5. Install and start the app:

   ```sh
   npm install
   npm run dev
   ```

Without both Supabase values, real authentication and cloud features remain unavailable. The local demo workspaces still work and do not simulate cloud sign-in or synchronization.

## Local demo accounts

The sign-in page offers two password-free demo workspaces:

- **Student workspace** — `student@demo.cloudinote.local`
- **Creative workspace** — `creative@demo.cloudinote.local`

Choose **Open demo** to enter; these are local preview profiles, not Supabase accounts. Notes, tasks, folders, drawings, and reminders are saved in that browser's local storage and do not sync across devices or to Supabase. Use **Log out** to leave the demo workspace. Do not treat demo mode as an authenticated or private environment.

## Checks

```sh
npm test
npm run build
```

`npm test` covers private-note authenticated encryption locally. Database, authentication, realtime, and cross-device synchronization checks require a configured Supabase project and at least two signed-in browser sessions; no Supabase credentials are included in this repository.

## Security notes

- Every user-owned table has row-level security. Drawing objects are in a private bucket with per-user path policies. Use only the anon/publishable key in Vite environment variables.
- Private-note title and HTML are encrypted in the browser with PBKDF2-HMAC-SHA-256 (310,000 iterations) and AES-256-GCM using a fresh random salt and IV per encryption. The password is not persisted; the private-note envelope stores only KDF parameters, salt, IV, and ciphertext. Locked-note previews and searches do not read encrypted content.
- A private-note password is distinct from the Supabase login password. Losing it means encrypted note contents cannot be recovered. The password-change flow requires the current password and re-encrypts the account's private notes with the new one.
- Regular notes are stored as plaintext in the user's Supabase database rows. Private-note encryption is not end-to-end encryption for regular notes or metadata (the generic title, timestamps, flags, and ownership remain visible).

## Deploy to Vercel

Import the project into Vercel, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables, and deploy. `vercel.json` rewrites client-side routes to `index.html`. Add the production domain to Supabase Auth's allowed redirect URLs.

## Current sync behavior

Notes are cached in this browser for continuity, saved to Supabase, and subscribed to through Supabase Realtime. Note edits use an `updated_at` compare-and-set; if another device saved a newer version, the app reports a conflict rather than intentionally overwriting it. Offline edits are stored in a per-user local queue and retried on reconnect, including after a refresh. Other modules need an online connection to save.
