# FIELD v1.0 — Next.js + Supabase + Vercel

FIELD is a creative state log with:
- Public archive
- Private admin
- Supabase Auth login
- Public/private entries
- Edit/delete
- Statistics
- Rhizome map

## 1. Supabase
Run `supabase/schema.sql` in Supabase SQL Editor.

Then create your owner account:
Authentication → Users → Add user

## 2. Environment Variables
Copy `.env.example` to `.env.local` for local dev.

For Vercel, add:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

## 3. Local Dev
npm install
npm run dev

## 4. Deploy to Vercel
Upload this project to GitHub.
Import it into Vercel.
Add the environment variables.
Deploy.

## 5. Permissions
Visitors only see `is_public = true` entries.
Logged-in owner can write, edit, delete, and toggle public/private.
