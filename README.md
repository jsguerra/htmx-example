# HTMX App

A server-driven web application built with **HTMX** on the frontend and **Node.js/Express** on the backend. The backend returns HTML partials that HTMX swaps into the page, keeping JavaScript to a minimum. Data is sourced from [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with navigation links to Users and Photos |
| `/users/` | Searchable list of users displayed as cards (live search via HTMX) |
| `/photos/` | Grid of 20 photos with native lazy loading |

## Tech Stack

- **Frontend** — HTML, HTMX 2.0, plain CSS (BEM), Vite dev server
- **Backend** — Node.js, Express.js (MVC architecture), HTML partial responses
- **Data** — JSONPlaceholder (`/users`, `/photos`)
- **Principles** — S.O.L.I.D., separation of concerns, progressive enhancement

## Folder Structure

```
├── README.md
├── backend/                        # Express API (port 3000)
│   ├── package.json
│   ├── server.js                   # Entry point
│   └── src/
│       ├── app.js                  # Express app factory, DI wiring
│       ├── config/
│       │   └── config.js           # Port, API base URL
│       ├── controllers/
│       │   ├── pageController.js   # Home page partial
│       │   ├── userController.js   # Users page + search
│       │   └── photoController.js  # Photos page
│       ├── middleware/
│       │   └── corsMiddleware.js   # CORS headers for cross-origin requests
│       ├── routes/
│       │   ├── index.js            # Route registration (/api/*)
│       │   ├── pageRoutes.js       # GET /api/pages/home
│       │   ├── userRoutes.js       # GET /api/users, /api/users/search
│       │   └── photoRoutes.js      # GET /api/photos
│       ├── services/
│       │   ├── apiService.js       # Base HTTP client
│       │   ├── userService.js      # Fetch & search users
│       │   └── photoService.js     # Fetch photos
│       ├── utils/
│       │   └── escape.js           # HTML escaping (XSS prevention)
│       └── views/
│           ├── pages/
│           │   ├── homePage.js     # Hero section with nav links
│           │   ├── usersPage.js    # Search input + user list
│           │   └── photosPage.js   # Photo grid wrapper
│           └── partials/
│               ├── userCard.js     # Single user card
│               ├── userList.js     # Grid of user cards
│               ├── photoCard.js    # Single photo card
│               └── photoGrid.js    # Grid of photo cards
│
└── frontend/                       # Vite MPA (port 5173)
    ├── package.json
    ├── vite.config.js              # MPA build inputs + dev proxy
    ├── index.html                  # Home page
    ├── users/
    │   └── index.html              # Users page
    ├── photos/
    │   └── index.html              # Photos page
    ├── public/                     # Static assets
    └── src/
        └── style.css               # BEM stylesheet
```

## Architecture

The frontend is a **multi-page application (MPA)**. Each page is a standalone HTML file with its own `<nav>`, `<main>`, and HTMX setup. Navigation between pages uses standard `<a href>` links (full page loads).

HTMX is used declaratively — no custom JavaScript is required:

- **Content loading** — Each page's `<main>` has `hx-get` and `hx-trigger="load"` to fetch its content from the backend on page load.
- **Live search** — The users page search input uses `hx-trigger="keyup changed delay:300ms"` to filter results.
- **Error handling** — `hx-on:htmx:send-error` and `hx-on:htmx:response-error` attributes display a retry message if the backend is unreachable.
- **No-JS fallback** — Every page includes a `<noscript>` block with a message and navigation links.

## API Endpoints

| Method | Endpoint | Returns |
|--------|----------|---------|
| `GET` | `/api/pages/home` | Home page HTML partial |
| `GET` | `/api/users` | Users page HTML partial (search bar + user cards) |
| `GET` | `/api/users/search?search=query` | Filtered user list HTML partial |
| `GET` | `/api/photos` | Photos page HTML partial (20 photo cards) |

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

## Getting Started

### Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Start development servers

Run each command in a separate terminal:

```bash
# Terminal 1 — Backend (http://localhost:3000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

The Vite dev server proxies `/api` requests to the Express backend. Open **http://localhost:5173** in your browser.

### Start production servers

```bash
# Backend
cd backend
npm start
```

## Build & Deploy

### Build the frontend for production

```bash
cd frontend
npm run build
```

This outputs static files to `frontend/dist/`.

### Preview the production build locally

```bash
cd frontend
npm run preview
```

### Deploy

1. **Backend** — Deploy the `backend/` directory to any Node.js host (Railway, Render, Fly.io, AWS, etc.). Set the `PORT` environment variable if needed. Start with `npm start`.
2. **Frontend** — Deploy the `frontend/dist/` build output to any static host (Vercel, Netlify, Cloudflare Pages, S3, etc.). Configure the host to:
   - Proxy `/api/*` requests to the backend URL.

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Backend server port |

## Stopping the Servers

Press `Ctrl+C` in each terminal to stop the running server.