# Gitty - Gamified Coding Tracker

A full-stack project that tracks coding activity and rewards developers with XP, stats, and competitive features.

## Overview

`gitty_gamified` is organized into two main areas:

- `frontend/` – Next.js web app (dashboard and user-facing UI)
- `backend/` – Backend services:
  - `api/` – Node.js + Express + Prisma API
  - `extension/` – VS Code extension for activity tracking

## Repository Structure

gitty_gamified/
├── backend/
│   ├── api/
│   └── extension/
├── frontend/
├── .gitignore
├── package.json
└── README.md

## Tech Stack

### Frontend (`frontend/`)
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Radix UI components

### Backend API (`backend/api`)
- Node.js
- Express
- TypeScript
- Prisma ORM
- JWT auth
- Socket.IO

### VS Code Extension (`backend/extension`)
- TypeScript
- VS Code Extension API
- Axios
- Socket.IO Client

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm 9+
- (For API) a database connection string for Prisma
- (Optional) VS Code for extension development/testing

## Setup

Install dependencies in each workspace:

1. Root (shared scripts/config):
   - `npm install`

2. Frontend:
   - `cd frontend`
   - `npm install`

3. Backend API:
   - `cd backend/api`
   - `npm install`

4. VS Code Extension:
   - `cd backend/extension`
   - `npm install`

## Environment Variables

Create a `.env` file inside `backend/api/` with at least:

- `DATABASE_URL` – Prisma database connection string
- `JWT_SECRET` – secret used for authentication tokens
- Any additional variables required by your API implementation

Example:

DATABASE_URL="postgresql://user:password@localhost:5432/gitty"
JWT_SECRET="replace-with-a-strong-secret"

## Running the Project

### 1) Start Backend API

From `backend/api/`:

- `npm run dev`

Common scripts:
- `npm run dev` – run API in development mode
- `npm run build` – compile TypeScript
- `npm run start` – run compiled API
- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:push`
- `npm run prisma:studio`

### 2) Start Frontend

From `frontend/`:

- `npm run dev`

Common scripts:
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

### 3) Run VS Code Extension (development)

From `backend/extension/`:

- `npm run compile`

Then open the extension folder in VS Code and launch the extension host (`F5`).

Available extension commands:
- `Gitty: Start Tracking`
- `Gitty: Stop Tracking`
- `Gitty: Show Stats`
- `Gitty: Join Battle`
- `Gitty: Open Dashboard`

Extension settings:
- `gitty.apiUrl` (default: `http://localhost:3000/api`)
- `gitty.token`

## Recommended Local Workflow

1. Start API server (`backend/api`)
2. Start frontend app (`frontend`)
3. Run extension in VS Code extension host (`backend/extension`)
4. Ensure extension `gitty.apiUrl` points to your running API

## Notes

- This repository is not a Turborepo in its current form, even though older documentation may reference monorepo tooling.
- Ensure each subproject has dependencies installed separately.
- Keep secrets out of source control (`.env` files are ignored by default patterns).

## Contributing

1. Create a branch
2. Make focused, incremental commits
3. Open a pull request with clear context and testing notes

## License

MIT