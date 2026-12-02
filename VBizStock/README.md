# VBizStock – Sales & Inventory

React (Vite) frontend · Express API as Vercel serverless functions · PostgreSQL on Supabase.

Live site: https://vbizstock.vercel.app/

## Data
- Database: the original project export (MySQL) was converted to PostgreSQL and hosted on Supabase.
  - `database/supabase_schema.sql` – converted PostgreSQL schema (already run in Supabase).
  - `database/db_project.sql` – put your original MySQL export here (it was not in the files provided).
- **Full CRUD table:** `product` (Products page: search, view, create, edit, delete).
- Dashboard displays sales totals, inventory counts, low-stock levels, recent movements, and current stock overview.
- Sales page provides the staff checkout/cart workflow and read-only sale-item history.
- **Lookup tables (read-only in the UI dropdowns/list):** `category` (product dropdown, filter, names in the list) and `role`.
- Other tables used: `supplier`, `product_supplier`, `inventory_movement`, `sale`, `sale_item`, `users`.

The Products and Sales APIs do not require a login. Sales and stock movements are attributed to the first active user in `users`; add at least one active Supabase user before recording stock changes or sales. Since these APIs are unauthenticated, anyone who can reach the deployed app can change this data.

## Project layout
```
index.html, vite.config.mjs      Vite entry/config
src/                             React app (pages, components, API helper, style.css)
api/index.js                     Vercel serverless entry -> server/routes.js
server/routes.js                 Express routes (auth, CRUD, sales) using `pg` -> Supabase
server/dev.js                    Local API server (npm run dev)
vercel.json                      /api/* -> serverless function, everything else -> SPA
```

## Run locally
1. Create `.env` and set `DATABASE_URL` (Supabase -> Connect -> Transaction pooler, port 6543). Set `CLIENT_URL` for a frontend hosted on another origin; set `VITE_API_URL` to the API origin only when the API is hosted separately.
2. `npm install`
3. `npm run dev` -> open http://localhost:5173 (Vite proxies `/api` to the Express server on :3000).

## Deploy on Vercel
1. Push the repo to GitHub and import it in Vercel (Framework preset: **Vite**; build `npm run build`, output `dist`).
2. Settings -> Environment Variables: `DATABASE_URL` (Supabase pooler string) and, when needed, `CLIENT_URL`.
3. Deploy. `vercel.json` already routes `/api/*` to the serverless API and everything else to the React app.

## Notes
- Use the Supabase **Transaction pooler** string (port 6543) for `DATABASE_URL`; the direct connection exhausts connections on serverless.
- Redeploy after changing environment variables (Vercel only applies them to new deployments).
