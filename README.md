# ResolveHub · Smart Campus Complaint Management System (Supabase Edition)

ResolveHub is a modern full-stack web platform built for Guru Nanak Dev Engineering College (GNDEC), Ludhiana. It unifies and automates campus grievance reporting, real-time lifecycle tracking, and administrative redressal workflows across hostels, academics, IT infrastructure, mess facilities, and campus grounds.

Powered by **React 19 + Vite** on the frontend and **Supabase (PostgreSQL + Row Level Security)** on the backend.

---

## Highlights & Features

- **Supabase Cloud Infrastructure**: High-performance PostgreSQL database with relational foreign keys, automated audit trail triggers, and Row Level Security (RLS) policies.
- **Dual Deployment Options**:
  - **1-Click Full-Stack Serverless**: Deploy entire frontend + API on Vercel with zero server overhead via `vercel.json` and `api/index.js`.
  - **Decoupled Architecture**: Deploy frontend on Vercel/Netlify and Express backend on Render/Railway/Fly.
- **Role-Scoped Access Control**: Dedicated consoles for Students and Campus Administrators with institutional credential validation.
- **Strict Grievance Lifecycle**: Every ticket transitions predictably through `Pending` (Under Review) → `In Progress` → `Resolved` states with mandatory administrative resolution remarks.
- **Comprehensive Campus Scopes**:
  - Hostel & Mess
  - Academics & Examination
  - Library & Study Spaces
  - Campus Facilities & Civil
  - IT Services & WiFi
  - Security & Transport
  - General Administration
- **Institutional Design System**:
  - Bespoke **Charcoal (`#20242B`) × Mint (`#7CE3C3`) × Soft Lilac (`#C4B5FD`)** color palette.
  - Full Light and Dark Mode toggle.
  - Multi-tier typography: Plus Jakarta Sans (Headings), Inter (Forms & Data), JetBrains Mono (Ticket IDs & Roll numbers).

---

## Project Structure

```text
complaintSystem/
├── api/                    # Vercel Serverless API handler (index.js)
├── backend/
│   ├── config/             # Supabase client & connection (supabase.js, db.js)
│   ├── middleware/         # Auth verification & role guards (authMiddleware.js)
│   ├── routes/             # REST API routes (authRoutes.js, complaintRoutes.js)
│   ├── scripts/            # Database seeder (seedSupabase.js)
│   ├── services/           # Supabase & memory database service (dbService.js)
│   ├── server.js           # Express API server entry
│   ├── .env.example        # Backend environment template
│   └── package.json        # Backend dependencies (@supabase/supabase-js, bcryptjs, jwt)
│
├── frontend/
│   ├── public/             # Institutional assets (GNDEC logo, campus photos)
│   ├── src/
│   │   ├── api/            # Axios API client & interceptors
│   │   ├── components/     # UI primitives, Navbar, ComplaintCard, Modals
│   │   ├── context/        # AuthContext and ThemeContext
│   │   ├── lib/            # Supabase client (supabaseClient.js)
│   │   ├── pages/          # Home, Login, UserDashboard, AdminDashboard
│   │   └── index.css       # Tailwind v4 theme design tokens
│   ├── vite.config.js      # Vite config with backend proxy
│   └── package.json        # Frontend dependencies
│
├── supabase/
│   └── schema.sql          # Complete Supabase PostgreSQL schema, RLS & seed data
├── vercel.json             # Vercel 1-click full-stack deployment config
├── DEPLOYMENT.md           # Comprehensive cloud deployment instructions
├── package.json            # Root orchestrator scripts
└── README.md
```

---

## Quick Start (Local Development)

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Git](https://git-scm.com/)

### 2. Installation
```bash
git clone <repo-url>
cd complaintSystem

# Install dependencies across root, backend, and frontend
npm run install:all
```

### 3. Environment Configuration
Copy the template environment file:
```bash
cp backend/.env.example backend/.env
```

*(Note: If you haven't set up your Supabase project yet, ResolveHub automatically operates in zero-config development mode using pre-seeded GNDEC institutional demo records!)*

### 4. Run Concurrent Development Servers
```bash
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5001`

---

## Supabase Database Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard.
3. Paste the contents of [`supabase/schema.sql`](file:///Users/gurasees/Downloads/complaintSystem%202/supabase/schema.sql) and click **Run**.
4. Retrieve your `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from **Project Settings** -> **API**, and add them to `backend/.env`.
5. Run the verification seeder:
   ```bash
   npm run seed:supabase
   ```

See [`DEPLOYMENT.md`](file:///Users/gurasees/Downloads/complaintSystem%202/DEPLOYMENT.md) for full deployment instructions on Vercel and Render.

---

## Pre-Configured Demo Accounts

| Role | Institutional Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Student** | `student@gndec.ac.in` | `password123` | Submit complaints, view audit trail, filter status |
| **Admin** | `admin@gndec.ac.in` | `password123` | Full admin redressal console, update statuses, attach official remarks, delete resolved tickets |

---

## License

Institutional release for Guru Nanak Dev Engineering College (GNDEC), Ludhiana.
