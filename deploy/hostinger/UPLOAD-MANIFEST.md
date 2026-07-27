# Hostinger Upload Bundle

Generated deployment artifacts:

- `frontend-source.zip`
  Use for a Hostinger Node.js/Vite frontend app.
- `frontend-dist.zip`
  Use if you want to upload the built frontend directly into `public_html`.
- `backend-source.zip`
  Use for the Hostinger Node.js backend app.
- `frontend.env`
  Frontend environment file.
- `backend.env`
  Backend environment file. Rename to `.env` before upload if Hostinger asks for a file.
- `kaypahije-hostinger-database.sql`
  Full MySQL export with data for a fresh install only. Do not import this into an existing live database.
- `kaypahije-hostinger-database.zip`
  Zipped copy of the SQL export.
- `schema-hostinger.sql`
  Safe additive schema reference for an existing database.
- `LIVE_UPDATE.md`
  Safe checklist for updating an existing live site without losing data.

Suggested upload flow:

For a brand-new site:

1. Create/import the database with `kaypahije-hostinger-database.sql`.
2. Deploy `backend-source.zip` to the backend Node.js app.
3. Add values from `backend.env` in hPanel or upload it as `.env`.
4. Deploy `frontend-source.zip` to the frontend Node.js app.
5. Add values from `frontend.env` in hPanel.

For an existing live site:

1. Do not import `kaypahije-hostinger-database.sql` again.
2. Keep the current database and deploy only `backend-source.zip` and `frontend-source.zip`.
3. Use `schema-hostinger.sql` only as a reference if you need to verify table shape.
4. Follow `LIVE_UPDATE.md` before and after deployment.

Health check after upload:

- `https://api.kaypahije.com/api/health`
