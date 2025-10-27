# 🧾 IMP Assessment — Fullstack Monorepo Project

## 📌 Overview
**IMP Assessment** adalah proyek **Fullstack Monorepo** yang terdiri dari:
- **Backend API** menggunakan **Node.js + TypeScript + Hono + Drizzle ORM**
- **Frontend** menggunakan **Next + Vite + TypeScript**
- **Database** menggunakan **PostgreSQL**

Struktur dan setup proyek ini mengikuti arsitektur *modular monorepo* dengan **pnpm workspaces**, agar scalable dan mudah dikembangkan untuk tim besar.

---

## 🧱 Folder Structure
```
imp-assessment/
├── apps/
│   ├── api/                  # Backend API (Hono + Drizzle)
│   │   ├── src/
│   │   │   ├── routes/       # Endpoint definitions (auth, posts, etc.)
│   │   │   ├── schema/       # Database schema (Drizzle ORM)
│   │   │   ├── utils/        # Helpers & database connection
│   │   │   ├── middlewares/  # JWT & error handler
│   │   │   └── server.ts     # Entry point
│   │   ├── drizzle.config.ts
│   │   └── package.json
│   │
│   ├── web/                  # Frontend (React + Vite + TS)
│   │   ├── src/
│   │   │   ├── components/   # Reusable components
│   │   │   ├── pages/        # App routes/pages
│   │   │   ├── hooks/        # Custom React hooks
│   │   │   ├── utils/        # Helper functions
│   │   │   └── main.tsx      # App entry point
│   │   └── package.json
│   │
│   └── shared/               # Shared utils/types for monorepo
│
├── .env                      # Environment variables (backend)
├── pnpm-workspace.yaml        # Workspace config
├── package.json
└── README.md
```

---

## ⚙️ Tech Stack

| Layer | Stack |
|-------|--------|
| **Frontend** | Next js, Vite, TypeScript, TailwindCSS |
| **Backend** | Node.js, Hono, Drizzle ORM, TypeScript |
| **Database** | PostgreSQL 17 |
| **Auth** | JWT (JSON Web Token) |
| **Package Manager** | pnpm (monorepo) |
| **ORM Migration** | Drizzle Kit |
| **Styling** | TailwindCSS + ShadCN UI |

---

## 🔧 Prerequisites
Pastikan sudah terinstall:
- Node.js ≥ 20
- pnpm ≥ 9
- PostgreSQL ≥ 15

---

## 🔐 Environment Setup

Buat file `.env` di root project (`C:\imp-assessment\.env`):

```env
DATABASE_URL=postgresql://azka_mubarok:yorforger12@127.0.0.1:5432/postgres
JWT_SECRET=supersecretkey
PORT=8787
```

> Jangan commit file `.env` ke GitHub (masukkin ke `.gitignore`)

---

## 🗄️ PostgreSQL Setup (Windows)

1. Buka file konfigurasi:
   ```
   C:\Program Files\PostgreSQL\17\data\pg_hba.conf
   ```
2. Ubah seluruh metode auth jadi `md5`:
   ```
   local   all             all                                     md5
   host    all             all             127.0.0.1/32            md5
   host    all             all             ::1/128                 md5
   ```
3. Restart PostgreSQL:
   ```powershell
   net stop postgresql-x64-17
   net start postgresql-x64-17
   ```
4. Reload config:
   ```sql
   SELECT pg_reload_conf();
   ```

---

## 🚀 Running the Project

### 🧩 1. Install Dependencies
```bash
pnpm install
```

### 🧩 2. Start Backend (API)
```bash
pnpm --filter api dev
```
Output expected:
```
✅ DATABASE_URL = postgresql://azka_mubarok:yorforger12@127.0.0.1:5432/postgres
🚀 API running on http://localhost:8787
```

### 🧩 3. Start Frontend (Web)
```bash
pnpm --filter web dev
```
Frontend akan jalan di:
```
http://localhost:5173
```

---

## 🧭 API Endpoints

### 🔹 Auth
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/auth/signup` | Register user baru |
| `POST` | `/auth/login` | Login user & return JWT |

### 🔹 Posts
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `GET` | `/posts?page=1&limit=5` | Ambil semua post |
| `POST` | `/posts` | Buat post baru (auth required) |

---

---

## 🎨 Frontend Development

### Features:
- Next js
- Routing pakai React Router DOM
- Styling pakai TailwindCSS
- API calls pakai `axios`
- Auth persist pakai `localStorage`


## 📦 Build & Deployment

### Build frontend
```bash
pnpm --filter web build
```

### Build backend
```bash
pnpm --filter api build
```

Output akan muncul di folder `dist/` masing-masing app.  
Untuk deployment, bisa pakai:
- **Frontend:** Vercel / Netlify  
- **Backend:** Railway / Render / Fly.io  
- **Database:** Neon.tech / Supabase / Railway PostgreSQL

---

## 🧑‍💻 Author
**Muhamad Azka Mubarok**  
💻 Fullstack Developer  
📍 Bogor, Indonesia  
🚀 GitHub: [@azkaa23](https://github.com/azkaa23)  
✉️ Email: muhamadazka121@gmail.com  

---

## 🧩 License
MIT License © 2025 Muhamad Azka Mubarok
