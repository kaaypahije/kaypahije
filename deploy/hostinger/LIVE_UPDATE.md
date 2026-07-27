# Hostinger Live Update Guide

Use this guide when the website is already live and you want to deploy a code update
without losing admin data, business listings, categories, subcategories, or uploaded media.

## Safe rule

Do **not** import `kaypahije-hostinger-database.sql` on an existing live site.

That file is only for a brand-new install. It drops and recreates tables, so importing
it again can wipe the live database.

## What to deploy

Upload only the application ZIP files:

- `backend-source.zip`
- `frontend-source.zip`

Keep the current Hostinger database, database host, username, and password unchanged
unless you are intentionally migrating to a new database.

## Before you deploy

1. Create a manual backup of the current database in phpMyAdmin.
2. Confirm the live app is pointing to the correct database name and host.
3. Keep `BOOTSTRAP_DB_ON_START=false` for production.
4. Do not run any fresh-install SQL dump on the live database.

## After you deploy

1. Visit `https://api.kaypahije.com/api/health`
2. Log in to admin and confirm existing records are still visible.
3. Open a few live listings and verify images, categories, and subcategories.

## If admin looks empty

1. Check whether the app is connected to a new blank database.
2. Check whether the database credentials were changed during deployment.
3. Restore the backup if a full dump was imported by mistake.

## Seeder note

The seed/import scripts in this project are designed to be additive.
They create missing records and update safe defaults, but they do not intentionally
clear live data.
