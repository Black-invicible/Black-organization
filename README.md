# Black Organization

Black Organization's public website and Supabase-backed data services.

## Production architecture

- `public/` — static website deployed on Cloudflare Pages at https://blackorganization.org.
- Supabase project `Black Organization` — PostgreSQL database, Auth and Storage.
- `public/assets/js/bo-supabase.js` — browser-side Supabase client and shared form/admin integration.
- Supabase Row Level Security — public visitors can submit forms and read explicitly published content; private submissions and administration records require an authorised admin account.
- `backend/` — legacy Express/Mongoose implementation retained for reference only. It is not the production API and must not be deployed or configured with the Strimmer database.

## Supabase project

- Project ref: `zgrzgwdwsaormzrsivxq`
- Region: Frankfurt (`eu-central-1`)
- Public project URL: `https://zgrzgwdwsaormzrsivxq.supabase.co`
- The website uses the publishable key only. Never place a Supabase secret/service-role key in website files or GitHub.

## Database features

- Membership registrations
- Contact messages
- Volunteer applications
- Donation intentions (not proof of payment)
- Company service briefs
- Company directory records
- Design gallery and likes
- Community stories with moderation status
- Public document archive metadata and Storage objects
- Admin membership and role checks

Every exposed table has Row Level Security enabled. Public write access is limited to submission tables; private records are only readable by authorised administrators. Uploaded design/document files are written by authenticated administrators.

## First administrator setup

The admin dashboard is protected by Supabase Auth and the `public.admin_users` allow-list.

1. In the Supabase dashboard for this project, open **Authentication → Users** and create the administrator account. Confirm the email address.
2. Copy that user's UUID.
3. In **SQL Editor**, run the following statement with the real UUID:
   ```sql
   insert into public.admin_users (user_id, role)
   values ('PASTE-AUTH-USER-UUID-HERE', 'admin')
   on conflict (user_id) do update set role = excluded.role;
   ```
4. Visit https://blackorganization.org/admin and sign in with that account.

Do not share the password or any secret key in chat. The publishable key in the static website is designed for browser use and is protected by RLS.

## Static deployment

Cloudflare Pages publishes the `public/` directory. Supabase is accessed directly by the browser through its Data API, Auth and Storage. No Express server is required for the connected forms and static-site features.

## Legacy backend

The old `backend/` folder still contains MongoDB/Mongoose routes and is not connected to the new Supabase project. It is retained only as historical code while the Supabase migration is completed. Do not add a MongoDB connection string for Strimmer or expose private records through those old routes.\n\n## Remaining local-only workspace data\n\nThe two Creative Academy writing-room pages (`public/pages/CreativeAcademy v2.1.html` and its Copy variant) still use IndexedDB for offline drafts, code projects, marquees and design boards. Those workspaces are device-local by design and are not yet synced to Supabase. Storybook drafts/autosave are also local to the browser; published story submissions are stored in Supabase and await administrator moderation. Donation submissions record a pledge only; no payment gateway or payment confirmation is connected yet.
