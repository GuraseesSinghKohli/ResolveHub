# ResolveHub · Supabase Cloud Deployment Guide

This guide provides end-to-end instructions for deploying **ResolveHub** to production using **Supabase** (PostgreSQL database & Auth infrastructure) and **Vercel Multi-Services**.

---

## 1. Supabase Database Setup

### Step 1.1: Create a Supabase Project
1. Navigate to [supabase.com](https://supabase.com) and log in or sign up.
2. Click **New Project**.
3. Choose an organization, enter a name (e.g. `resolvehub-gndec`), set a secure database password, and select the region nearest to your users (e.g., `ap-south-1` South Asia - Mumbai).
4. Click **Create new project** and wait ~1-2 minutes for provisioning to finish.

### Step 1.2: Execute Schema & Seed Data
1. In your Supabase Project Dashboard, click on **SQL Editor** in the left sidebar.
2. Click **New Query**.
3. Open the file [`supabase/schema.sql`](file:///Users/gurasees/Downloads/complaintSystem%202/supabase/schema.sql) in this repository and copy its entire contents.
4. Paste the SQL into the Supabase SQL Editor and click **Run** (or `Cmd + Enter` / `Ctrl + Enter`).
5. You should see `Success. No rows returned`.
6. Click on **Table Editor** in the sidebar. You will see three configured tables:
   - `users` (pre-seeded with `student@gndec.ac.in` and `admin@gndec.ac.in`)
   - `complaints` (pre-seeded with sample campus grievances)
   - `status_history` (audit lifecycle log)

### Step 1.3: Retrieve API Keys
1. In your Supabase Dashboard, go to **Project Settings** (gear icon) -> **API**.
2. Note down the following values:
   - **Project URL** (`https://<project-ref>.supabase.co`) -> `SUPABASE_URL`
   - **anon public** key (`eyJhbGciOi...`) -> `SUPABASE_ANON_KEY` / `VITE_SUPABASE_ANON_KEY`
   - **service_role secret** key (`eyJhbGciOi...`) -> `SUPABASE_SERVICE_ROLE_KEY` *(Never expose this on the client)*

---

## 2. Deploy on Vercel as a Multi-Service Project (Recommended)

ResolveHub is configured for Vercel Multi-Services deployment via [`vercel.json`](file:///Users/gurasees/Downloads/complaintSystem%202/vercel.json):
- **`backend` service**: Node/Express server in `./backend` (framework: `express`).
- **`frontend` service**: React/Vite SPA in `./frontend` (framework: `vite`).
- **Shared routing**:
  - `/api/(.*)` and `/api` $\rightarrow$ routed to `backend`
  - `/(.*)` $\rightarrow$ routed to `frontend`

Both services build independently and run under a single unified domain with no CORS overhead.

### Steps:
1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New** -> **Project**.
3. Import your GitHub repository (`ResolveHub`).
4. Vercel will automatically detect `vercel.json` and configure both the `backend` and `frontend` services.
5. Under **Environment Variables**, add:
   | Key | Value | Service Scope |
   | :--- | :--- | :--- |
   | `SUPABASE_URL` | Your Supabase Project URL | Backend |
   | `SUPABASE_ANON_KEY` | Your Supabase anon key | All |
   | `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service_role key | Backend |
   | `JWT_SECRET` | A secure random 32+ character string | Backend |
   | `NODE_ENV` | `production` | All |
6. Click **Deploy**.
7. Vercel builds both services and deploys your unified application.

---

## 3. Alternative Option: Separate Frontend (Vercel) + Backend (Render / Railway)

If you prefer deploying `backend` on Render and `frontend` on Vercel:

### Step 3.1: Deploy Backend to Render
1. Go to [render.com](https://render.com) and click **New +** -> **Web Service**.
2. Connect your GitHub repository.
3. Configure:
   - **Name**: `resolvehub-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Under **Environment Variables**, add:
   - `PORT`: `5001`
   - `NODE_ENV`: `production`
   - `SUPABASE_URL`: `https://<your-project>.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY`: `<your-supabase-service-role-key>`
   - `JWT_SECRET`: `<secure-jwt-secret>`
5. Click **Deploy Web Service**.
6. Copy your public backend URL (e.g. `https://resolvehub-backend.onrender.com`).

### Step 3.2: Deploy Frontend to Vercel
1. Go to [vercel.com](https://vercel.com) and click **Add New** -> **Project**.
2. Connect your repository.
3. Set **Root Directory** to `frontend`.
4. Under **Environment Variables**, add:
   - `VITE_API_URL`: `https://resolvehub-backend.onrender.com/api`
   - `VITE_SUPABASE_URL`: `https://<your-project>.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: `<your-supabase-anon-key>`
5. Click **Deploy**.

---

## 4. Pre-Configured Demo Institutional Credentials

Once deployed, you can immediately test student and administrator access using the pre-seeded credentials:

| Role | Institutional Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Student** | `student@gndec.ac.in` | `password123` | Submit complaints, view audit trail, filter status |
| **Admin** | `admin@gndec.ac.in` | `password123` | Full admin redressal console, update statuses, attach official remarks, delete resolved tickets |

---

## 5. Local Development with Supabase & Vercel Dev

To run both services together using Vercel CLI:

```bash
# 1. Install dependencies
npm run install:all

# 2. Test locally using Vercel dev (runs all services together)
vercel dev
```

Or using native npm scripts:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` and automatically proxy `/api` calls to the backend on `http://localhost:5001`.
