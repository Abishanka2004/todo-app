# Todo App — Ziptrrip Assignment

A full-stack todo application with a multi-page React frontend and an Express.js backend.

## Project structure

```
todo-app/
├── backend/          # Node.js + Express REST API
│   ├── server.js
│   ├── package.json
│   └── data/
│       └── todos.json   (auto-created on first run)
├── frontend/         # React + Vite multi-page app
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── api/todos.js
│   │   └── pages/
│   │       ├── TodoList.jsx
│   │       └── TodoDetail.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── docs/
    ├── API.md
    └── FEATURES.md
```

## Quick start

### 1. Backend

```bash
cd backend
npm install
npm start
# API runs on http://localhost:4000
```

Use `npm run dev` instead of `npm start` during development (uses nodemon for auto-reload).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# App opens on http://localhost:3000
```

## Pages

| URL | Description |
|-----|-------------|
| `/` | Todo list page — shows all todos with filters |
| `/todo?id=<uuid>` | Single todo detail page |

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Vite |
| Backend | Node.js, Express.js |
| Storage | JSON file (`backend/data/todos.json`) |
| Unique IDs | `uuid` v4 |

## Docs

- [API reference](./docs/API.md)
- [Features](./docs/FEATURES.md)
