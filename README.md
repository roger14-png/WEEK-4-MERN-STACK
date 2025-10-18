# MERN Blog Starter (single-zip)

This archive contains a minimal full-stack MERN blog starter.

## Structure

- `server/` - Express + Mongoose API (port 5000)
- `client/` - Vite + React front-end (port 5173)

## Quick setup

1. Ensure Node.js (v18+) and MongoDB are installed and running.
2. Unzip the archive.
3. Server:
   - cd server
   - cp .env.example .env and edit values (MONGO_URI, JWT_SECRET)
   - npm install
   - npm run dev
4. Client:
   - cd client
   - cp .env.example .env
   - npm install
   - npm run dev

Default API base: http://localhost:5000/api

Notes:
- Uploaded images are stored in `server/uploads/` (ensure writable).
- This project is a starter — please review security (use https, httpOnly cookies for auth in production).

## Upgraded: Dashboard UI + Tailwind CSS + Admin Stats API

This upgraded package includes a dashboard-style UI in `client/src/pages` and `client/src/components` and an admin stats API at `/api/admin/stats`.

### Client - Tailwind setup notes
After extracting and before running the client dev server, run these in `client/`:
```
npm install
npm install -D tailwindcss postcss autoprefixer @headlessui/react @heroicons/react
npx tailwindcss init -p
```
Tailwind files are already added (`tailwind.config.js`, `postcss.config.js`, `src/index.css`). Build the CSS (optional):
```
npm run build:css
```

### Admin stats endpoint
- GET `/api/admin/stats` (requires auth header `Authorization: Bearer <token>`)
Returns JSON: `{ posts, comments, categories, users }`
