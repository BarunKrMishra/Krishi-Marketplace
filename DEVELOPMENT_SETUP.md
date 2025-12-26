# Development Setup for Krishi

This document explains how to set up the project locally for development on Windows (PowerShell). It covers installing dependencies, environment variables, running backend and frontend, database migrations, and useful development commands.

## Requirements

- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Redis (optional; required for caching if used)
- PowerShell (instructions assume PowerShell)

## Clone and install

1. Clone the repository and install dependencies:

```powershell
git clone <repo-url> krishi
cd krishi
npm run install:all
```

This runs `npm install` in the root, `backend`, and `frontend` directories.

## Environment variables

Create a `.env` file in `backend/` with the following common variables (example):

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/krishi
JWT_SECRET=your_jwt_secret
REDIS_URL=redis://localhost:6379
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET=...
RAZORPAY_KEY=...
RAZORPAY_SECRET=...
```

Adjust values for production and sensitive values should be stored securely.

## Run the app locally

Start both backend and frontend concurrently from the repo root (PowerShell):

```powershell
npm run dev
```

- Backend dev server: `backend` uses `nodemon src/server.js` and listens on `PORT` from `.env` (default documented above).
- Frontend dev server: `frontend` uses `react-scripts start` and proxies API calls to the backend in development.

You can also run each side individually:

```powershell
# Backend
cd backend; npm run dev
# Frontend
cd frontend; npm start
```

## Database

- Run migrations and seed data (backend):

```powershell
cd backend
npm run migrate
npm run seed
```

Migrations and seeding scripts are in `backend/database/`.

## Tests

Run all tests from the root:

```powershell
npm test
```

Or run backend tests only:

```powershell
cd backend; npm test
```

## Linting

Each package exposes a `lint` script that runs `eslint` for the respective code. From the root, run:

```powershell
# Run both linters (may print but not fail)
npm run lint || echo "Lint finished"
```

## Useful tips

- Keep `.env` out of version control.
- Use `nodemon` for automatic backend restarts during development.
- Run `npm run test:watch` in `backend` for continuous testing while developing.

If anything here doesn't match your local setup, tell me and I'll update this document accordingly.
