# Lab 3 - Vue Shop App

This project has two parts:
- `backend/` contains the JSON Server data source.
- `frontend/` contains the Vue 3 app.

## Prerequisites

- Node.js 20 or newer
- npm

## Setup

Open a terminal in the project root:

```sh
cd "D:\ITI\Vue\Lab 3"
```

Install the frontend dependencies:

```sh
cd frontend
npm install
```

## Start the JSON Server

Open a first terminal in the project root and run:

```sh
npx json-server --watch backend/db.json --port 3000
```

JSON Server will start at:
- `http://localhost:3000/`
- `http://localhost:3000/products`

Keep this terminal open while using the app.

## Start the Vue Project

Open a second terminal and run:

```sh
cd frontend
npm run dev
```

Vite will show the local address for the app, usually:
- `http://localhost:5173/`

Open that URL in your browser.

## Notes

- The app reads products from `http://localhost:3000`.
- If the Vue app shows no data, make sure JSON Server is still running.
- If `npx json-server` is not available, install it first with:

```sh
npm install -g json-server
```

## Available Scripts

Inside `frontend/`:

```sh
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview the production build
```
