<div align="center">
  <h1>🎮 Gitty - Turn Your Coding Experience into XP</h1>
  <p><strong>Gamify your development workflow with real-time activity tracking, competitive battles, and achievement systems</strong></p>
  
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
  [![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
  
  <p>
    <a href="#-features">Features</a> •
    <a href="#-architecture">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-documentation">Documentation</a> •
    <a href="#-api-reference">API</a>
  </p>
</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Detailed Setup](#-detailed-setup)
- [Configuration](#-configuration)
- [Development Workflow](#-development-workflow)
- [API Reference](#-api-reference)
- [VS Code Extension](#-vs-code-extension)
- [Database Schema](#-database-schema)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Gitty** is a comprehensive gamification platform that transforms your coding journey into an engaging RPG-like experience. Track your development activities, earn XP, level up, compete in real-time coding battles, and maintain daily streaks—all while improving your programming skills.

### 🏗️ Repository Structure

```
gitty_gamified/
├── backend/
│   ├── api/                    # Express + Prisma REST API
│   │   ├── src/
│   │   │   ├── config/        # Database configuration
│   │   │   ├── controllers/   # Request handlers
│   │   │   ├── middleware/    # Auth & validation
│   │   │   ├── models/        # Prisma models
│   │   │   ├── routes/        # API endpoints
│   │   │   ├── services/      # Business logic
│   │   │   └── types/         # TypeScript types
│   │   ├── prisma/
│   │   │   ├── schema.prisma  # Database schema
│   │   │   └── migrations/    # SQL migrations
│   │   └── package.json
│   │
│   └── extension/             # VS Code Extension
│       ├── src/
│       │   ├── controllers/   # Extension commands
│       │   ├── models/        # Data models
│       │   ├── services/      # API & tracking
│       │   └── views/         # Webview panels
│       └── package.json
│
├── frontend/                  # Next.js 15 Web App
│   ├── src/
│   │   ├── app/              # App Router pages
│   │   │   ├── (marketing)/  # Landing pages
│   │   │   ├── dashboard/    # User dashboard
│   │   │   ├── battle/       # Battle arena
│   │   │   └── sessions/     # Session analytics
│   │   ├── components/
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── marketing/    # Landing page sections
│   │   │   ├── battle/       # Battle components
│   │   │   └── dashboard/    # Dashboard widgets
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities
│   │   ├── styles/           # Global styles
│   │   └── constants/        # App constants
│   └── public/
│       ├── fonts/            # Custom fonts
│       ├── icons/            # App icons
│       └── images/           # Static assets
│
├── .gitignore
├── package.json
└── README.md
```

---

## ✨ Features

### 🎮 Core Gamification
- **XP System**: Earn experience points for every coding activity
- **Level Progression**: Advance through levels with increasing XP requirements
- **Daily Streaks**: Maintain consecutive coding days for bonus rewards
- **Achievements**: Unlock badges and milestones
- **Leaderboards**: Compete with developers worldwide

### ⚔️ Battle System
- **Real-time Coding Battles**: Compete against other developers
- **LeetCode Integration**: Solve algorithmic challenges
- **Live Scoring**: Real-time score updates and rankings
- **Video Chat**: Optional WebRTC video communication
- **Battle History**: Track your wins, losses, and performance

### 📊 Analytics & Tracking
- **Activity Monitoring**: Automatic tracking of coding sessions
- **Session Analytics**: Detailed insights into your productivity
- **Language Statistics**: Track time spent in different languages
- **Project Insights**: Per-project activity breakdown
- **Idle Detection**: Smart pause when you're away

### 🔌 VS Code Integration
- **Seamless Tracking**: Automatic activity logging in VS Code
- **Status Bar Widget**: Real-time XP and level display
- **Quick Commands**: 20+ commands for all features
- **Notifications**: XP gain and achievement alerts
- **Dashboard Access**: One-click access to web dashboard

### 🎨 Modern UI/UX
- **Dark Mode**: Full dark/light theme support
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion powered transitions
- **Accessibility**: WCAG compliant components
- **50+ UI Components**: Built with Radix UI and shadcn/ui

---

## 🏛️ Architecture

### System Design

```
┌─────────────────┐
│   VS Code       │
│   Extension     │◄────┐
└────────┬────────┘     │
         │              │
         │ WebSocket    │ REST API
         │              │
         ▼              │
┌─────────────────────────────┐
│   Backend API (Express)     │
│   ┌─────────────────────┐   │
│   │  Controllers        │   │
│   │  ├─ User            │   │
│   │  ├─ Activity        │   │
│   │  ├─ Battle          │   │
│   │  └─ Session         │   │
│   └─────────────────────┘   │
│   ┌─────────────────────┐   │
│   │  Services           │   │
│   │  └─ LeetCode API    │   │
│   └─────────────────────┘   │
│   ┌─────────────────────┐   │
│   │  Socket.IO Server   │   │
│   └─────────────────────┘   │
└──────────┬──────────────────┘
           │
           │ Prisma ORM
           ▼
┌─────────────────────┐
│   PostgreSQL DB     │
│   (Neon/Supabase)   │
└─────────────────────┘
           ▲
           │
           │ REST API
           │
┌──────────┴──────────┐
│   Next.js Frontend  │
│   ┌───────────────┐ │
│   │  App Router   │ │
│   │  ├─ Marketing │ │
│   │  ├─ Dashboard │ │
│   │  ├─ Battle    │ │
│   │  └─ Sessions  │ │
│   └───────────────┘ │
└─────────────────────┘
```

### Data Flow

1. **Activity Tracking**: VS Code Extension → WebSocket → API → Database
2. **Battle System**: Frontend → REST API → Socket.IO → Real-time Updates
3. **Analytics**: Database → API → Frontend Dashboard
4. **Authentication**: JWT tokens stored in extension & browser

---

## 🛠️ Tech Stack

### Frontend (`frontend/`)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15.1.4 | React framework with App Router |
| **React** | 19.0.0 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 3.4.1 | Utility-first styling |
| **Radix UI** | Latest | Accessible component primitives |
| **shadcn/ui** | Latest | Pre-built component library |
| **Framer Motion** | 11.18.0 | Animation library |
| **React Hook Form** | 7.54.2 | Form management |
| **Zod** | 3.24.1 | Schema validation |
| **Recharts** | 2.15.0 | Data visualization |
| **Lucide React** | Latest | Icon library |
| **next-themes** | 0.4.4 | Theme management |

### Backend API (`backend/api/`)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18+ | Runtime environment |
| **Express** | 4.18.2 | Web framework |
| **TypeScript** | 5.3.0 | Type safety |
| **Prisma** | 5.8.0 | ORM and database toolkit |
| **PostgreSQL** | Latest | Primary database |
| **Socket.IO** | 4.7.0 | Real-time communication |
| **JWT** | 9.0.2 | Authentication |
| **bcryptjs** | 2.4.3 | Password hashing |
| **Axios** | 1.15.0 | HTTP client |
| **dotenv** | 16.3.1 | Environment variables |

### VS Code Extension (`backend/extension/`)
| Technology | Version | Purpose |
|------------|---------|---------|
| **TypeScript** | 5.0.0 | Type safety |
| **VS Code API** | 1.80.0+ | Extension framework |
| **Axios** | 1.6.0 | API communication |
| **Socket.IO Client** | 4.7.0 | Real-time updates |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

| Requirement | Version | Download |
|-------------|---------|----------|
| **Node.js** | 18+ (LTS recommended) | [nodejs.org](https://nodejs.org/) |
| **npm** | 9+ | Included with Node.js |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |
| **VS Code** | 1.80+ | [code.visualstudio.com](https://code.visualstudio.com/) |
| **PostgreSQL** | 14+ | [postgresql.org](https://www.postgresql.org/) or use [Neon](https://neon.tech/) |

### Optional Tools
- **Bun** (alternative to npm): [bun.sh](https://bun.sh/)
- **Docker** (for containerized database): [docker.com](https://www.docker.com/)
- **Postman** (API testing): [postman.com](https://www.postman.com/)

---

## 🚀 Quick Start

Get up and running in 5 minutes:

```bash
# 1. Clone the repository
git clone https://github.com/abhinxvz/Gitty-Turn-your-coding-experience-into-XP.git
cd Gitty-Turn-your-coding-experience-into-XP

# 2. Install dependencies for all workspaces
npm install
cd frontend && npm install && cd ..
cd backend/api && npm install && cd ../..
cd backend/extension && npm install && cd ../..

# 3. Set up environment variables
cp backend/api/.env.example backend/api/.env
# Edit backend/api/.env with your database URL and JWT secret

# 4. Set up the database
cd backend/api
npx prisma generate
npx prisma db push
cd ../..

# 5. Start all services
# Terminal 1 - Backend API
cd backend/api && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev

# Terminal 3 - VS Code Extension (optional)
cd backend/extension && npm run compile
# Then press F5 in VS Code to launch extension host
```

🎉 **Done!** Visit `http://localhost:3000` for the web app.

---

## 🔧 Detailed Setup

### 1. Database Setup

#### Option A: Using Neon (Recommended for beginners)

1. Create a free account at [neon.tech](https://neon.tech/)
2. Create a new project
3. Copy the connection string
4. Paste it in `backend/api/.env` as `DATABASE_URL`

```env
DATABASE_URL="postgresql://user:password@ep-xxx.neon.tech/gitty?sslmode=require"
```

#### Option B: Local PostgreSQL

```bash
# Install PostgreSQL (macOS)
brew install postgresql@14
brew services start postgresql@14

# Create database
createdb gitty

# Update .env
DATABASE_URL="postgresql://localhost:5432/gitty"
```

#### Option C: Docker

```bash
# Run PostgreSQL in Docker
docker run --name gitty-postgres \
  -e POSTGRES_PASSWORD=gitty123 \
  -e POSTGRES_DB=gitty \
  -p 5432:5432 \
  -d postgres:14

# Update .env
DATABASE_URL="postgresql://postgres:gitty123@localhost:5432/gitty"
```

### 2. Environment Configuration

#### Backend API (`backend/api/.env`)

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/gitty"

# JWT Authentication
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS (Frontend URL)
FRONTEND_URL="http://localhost:3000"

# Optional: LeetCode API (for battles)
LEETCODE_API_URL="https://leetcode.com/api"
```

#### Frontend (`.env.local` in `frontend/`)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_WS_URL=http://localhost:3001

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

#### VS Code Extension

Configure in VS Code settings or `settings.json`:

```json
{
  "gitty.apiUrl": "http://localhost:3001/api",
  "gitty.dashboardUrl": "http://localhost:3000",
  "gitty.autoStartTracking": true,
  "gitty.idleTimeout": 120,
  "gitty.showNotifications": true
}
```

### 3. Database Migrations

```bash
cd backend/api

# Generate Prisma Client
npx prisma generate

# Push schema to database (development)
npx prisma db push

# Or run migrations (production)
npx prisma migrate deploy

# Open Prisma Studio (database GUI)
npx prisma studio
```

### 4. Install Dependencies

```bash
# Root workspace
npm install

# Frontend
cd frontend
npm install
# or
bun install

# Backend API
cd backend/api
npm install

# VS Code Extension
cd backend/extension
npm install
```

---

## ⚙️ Configuration

### Backend API Scripts

```bash
cd backend/api

# Development
npm run dev              # Start with hot reload
npm run build            # Compile TypeScript
npm run start            # Run compiled code

# Database
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Run migrations
npm run prisma:push      # Push schema (dev)
npm run prisma:studio    # Open database GUI

# Testing
npm run test             # Run tests
npm run test:watch       # Watch mode
```

### Frontend Scripts

```bash
cd frontend

# Development
npm run dev              # Start dev server (port 3000)
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Run ESLint
npm run type-check       # TypeScript check
```

### VS Code Extension Scripts

```bash
cd backend/extension

# Development
npm run compile          # Compile TypeScript
npm run watch            # Watch mode
npm run lint             # Run ESLint

# Testing
npm run test             # Run extension tests

# Packaging
npm run package          # Create .vsix file
```

---

## 🔄 Development Workflow

### Recommended Development Setup

1. **Start Backend API** (Terminal 1)
   ```bash
   cd backend/api
   npm run dev
   ```
   API runs on `http://localhost:3001`

2. **Start Frontend** (Terminal 2)
   ```bash
   cd frontend
   npm run dev
   ```
   Web app runs on `http://localhost:3000`

3. **Run VS Code Extension** (Terminal 3)
   ```bash
   cd backend/extension
   npm run compile
   ```
   Then press `F5` in VS Code to launch Extension Development Host

### Development Tips

- **Hot Reload**: All services support hot reloading
- **Database Changes**: Run `npx prisma db push` after schema changes
- **Type Safety**: Run `npm run type-check` before committing
- **Linting**: Use `npm run lint` to catch issues early
- **Debugging**: Use VS Code debugger for all components

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature description"

# Push to GitHub
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

---

## 📚 API Reference

### Authentication

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "developer",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "developer",
    "level": 1,
    "xp": 0
  },
  "token": "jwt-token-here"
}
```

#### Login
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Activity Tracking

#### Log Activity
```http
POST /api/activities
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "coding",
  "duration": 3600,
  "language": "TypeScript",
  "project": "gitty",
  "linesAdded": 150,
  "linesDeleted": 20
}
```

**Response:**
```json
{
  "activity": {
    "id": "uuid",
    "type": "coding",
    "xpGained": 50,
    "duration": 3600
  },
  "user": {
    "totalXp": 550,
    "level": 2
  }
}
```

#### Get Activity History
```http
GET /api/activities?limit=20&offset=0
Authorization: Bearer {token}
```

### Battle System

#### Create Battle
```http
POST /api/battles
Authorization: Bearer {token}
Content-Type: application/json

{
  "difficulty": "medium",
  "duration": 1800
}
```

#### Join Battle
```http
POST /api/battles/:battleId/join
Authorization: Bearer {token}
```

#### Submit Solution
```http
POST /api/battles/:battleId/submit
Authorization: Bearer {token}
Content-Type: application/json

{
  "code": "function solution() { ... }",
  "language": "javascript",
  "testsPassed": 10,
  "totalTests": 10
}
```

### Sessions

#### Start Session
```http
POST /api/sessions/start
Authorization: Bearer {token}
Content-Type: application/json

{
  "project": "gitty",
  "goal": "Implement battle system"
}
```

#### End Session
```http
POST /api/sessions/end
Authorization: Bearer {token}
Content-Type: application/json

{
  "sessionId": "uuid"
}
```

### WebSocket Events

Connect to `ws://localhost:3001`

**Client → Server:**
```javascript
// Join battle room
socket.emit('battle:join', { battleId: 'uuid' });

// Submit solution
socket.emit('battle:submit', { 
  battleId: 'uuid',
  code: 'solution code',
  testsPassed: 10
});
```

**Server → Client:**
```javascript
// Battle updates
socket.on('battle:update', (data) => {
  console.log('Battle state:', data);
});

// Opponent progress
socket.on('battle:opponent-progress', (data) => {
  console.log('Opponent:', data);
});

// Battle completed
socket.on('battle:completed', (data) => {
  console.log('Winner:', data.winner);
});
```

---

## 🔌 VS Code Extension

### Installation (Development)

1. Open `backend/extension` in VS Code
2. Press `F5` to launch Extension Development Host
3. In the new window, run commands with `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)

### Available Commands

| Command | Description | Shortcut |
|---------|-------------|----------|
| `Gitty: Start Tracking` | Begin activity tracking | - |
| `Gitty: Stop Tracking` | Stop activity tracking | - |
| `Gitty: Pause Tracking` | Pause tracking temporarily | - |
| `Gitty: Show Stats` | Display your stats | - |
| `Gitty: Open Dashboard` | Open web dashboard | - |
| `Gitty: Join Battle` | Join a coding battle | - |
| `Gitty: Create Battle` | Create new battle | - |
| `Gitty: Start Session` | Start coding session | - |
| `Gitty: End Session` | End current session | - |
| `Gitty: Check Streak` | View daily streak | - |
| `Gitty: Login` | Authenticate user | - |
| `Gitty: Logout` | Sign out | - |
| `Gitty: Settings` | Configure extension | - |

### Extension Settings

Access via `File > Preferences > Settings` → Search "Gitty"

```json
{
  "gitty.apiUrl": "http://localhost:3001/api",
  "gitty.dashboardUrl": "http://localhost:3000",
  "gitty.token": "",
  "gitty.autoStartTracking": true,
  "gitty.idleTimeout": 120,
  "gitty.showNotifications": true
}
```

### Publishing Extension

```bash
cd backend/extension

# Install vsce
npm install -g @vscode/vsce

# Package extension
vsce package

# Publish to marketplace
vsce publish
```

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│    User     │────────<│   Activity   │         │   Session   │
│             │         │              │         │             │
│ - id        │         │ - id         │         │ - id        │
│ - email     │         │ - userId     │         │ - userId    │
│ - username  │         │ - type       │         │ - startTime │
│ - password  │         │ - duration   │         │ - endTime   │
│ - level     │         │ - xpGained   │         │ - duration  │
│ - xp        │         │ - language   │         │ - project   │
│ - streak    │         │ - project    │         └─────────────┘
│ - lastActive│         │ - createdAt  │
└─────────────┘         └──────────────┘
       │
       │
       │                ┌──────────────┐
       └───────────────<│    Battle    │
                        │              │
                        │ - id         │
                        │ - player1Id  │
                        │ - player2Id  │
                        │ - winnerId   │
                        │ - status     │
                        │ - difficulty │
                        │ - createdAt  │
                        └──────────────┘
                               │
                               │
                               v
                        ┌──────────────────┐
                        │ BattleQuestion   │
                        │                  │
                        │ - id             │
                        │ - battleId       │
                        │ - questionData   │
                        │ - difficulty     │
                        └──────────────────┘
```

### Models

#### User
```prisma
model User {
  id          String     @id @default(uuid())
  email       String     @unique
  username    String     @unique
  password    String
  level       Int        @default(1)
  xp          Int        @default(0)
  streak      Int        @default(0)
  lastActive  DateTime   @default(now())
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  
  activities  Activity[]
  sessions    Session[]
  battlesAsP1 Battle[]   @relation("Player1")
  battlesAsP2 Battle[]   @relation("Player2")
  battlesWon  Battle[]   @relation("Winner")
}
```

#### Activity
```prisma
model Activity {
  id          String   @id @default(uuid())
  userId      String
  type        String   // "coding", "commit", "pr", etc.
  duration    Int      // seconds
  xpGained    Int
  language    String?
  project     String?
  linesAdded  Int?
  linesDeleted Int?
  createdAt   DateTime @default(now())
  
  user        User     @relation(fields: [userId], references: [id])
}
```

#### Session
```prisma
model Session {
  id        String    @id @default(uuid())
  userId    String
  startTime DateTime  @default(now())
  endTime   DateTime?
  duration  Int?      // seconds
  project   String?
  goal      String?
  
  user      User      @relation(fields: [userId], references: [id])
}
```

#### Battle
```prisma
model Battle {
  id         String   @id @default(uuid())
  player1Id  String
  player2Id  String?
  winnerId   String?
  status     String   @default("waiting") // "waiting", "active", "completed"
  difficulty String   // "easy", "medium", "hard"
  createdAt  DateTime @default(now())
  
  player1    User     @relation("Player1", fields: [player1Id], references: [id])
  player2    User?    @relation("Player2", fields: [player2Id], references: [id])
  winner     User?    @relation("Winner", fields: [winnerId], references: [id])
  questions  BattleQuestion[]
}
```

---

## 🚢 Deployment

### Backend API Deployment

#### Option 1: Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add PostgreSQL
railway add

# Deploy
railway up
```

#### Option 2: Render

1. Create account at [render.com](https://render.com)
2. New Web Service → Connect GitHub repo
3. Build Command: `cd backend/api && npm install && npx prisma generate`
4. Start Command: `cd backend/api && npm start`
5. Add environment variables
6. Deploy

#### Option 3: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create gitty-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Deploy
git subtree push --prefix backend/api heroku main
```

### Frontend Deployment

#### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Production
vercel --prod
```

#### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd frontend
npm run build
netlify deploy --prod --dir=.next
```

### VS Code Extension Publishing

```bash
cd backend/extension

# Create publisher account at marketplace.visualstudio.com
# Get Personal Access Token

# Login
vsce login <publisher-name>

# Publish
vsce publish
```

### Environment Variables for Production

**Backend API:**
```env
DATABASE_URL=postgresql://prod-db-url
JWT_SECRET=super-secure-production-secret
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
NEXT_PUBLIC_WS_URL=https://your-api-domain.com
```

---

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Failed
```bash
# Check DATABASE_URL format
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"

# Test connection
npx prisma db pull
```

#### Port Already in Use
```bash
# Kill process on port 3001 (API)
lsof -ti:3001 | xargs kill -9

# Kill process on port 3000 (Frontend)
lsof -ti:3000 | xargs kill -9
```

#### Prisma Client Not Generated
```bash
cd backend/api
npx prisma generate
```

#### Extension Not Loading
1. Check VS Code version (must be 1.80+)
2. Reload window: `Ctrl+Shift+P` → "Reload Window"
3. Check extension logs: `Help` → `Toggle Developer Tools`

#### CORS Errors
Update `backend/api/src/server.ts`:
```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

#### WebSocket Connection Failed
- Ensure Socket.IO server is running
- Check firewall settings
- Verify WebSocket URL in frontend

### Debug Mode

**Backend API:**
```bash
NODE_ENV=development DEBUG=* npm run dev
```

**Frontend:**
```bash
npm run dev -- --debug
```

**VS Code Extension:**
1. Open `backend/extension` in VS Code
2. Set breakpoints
3. Press `F5`
4. Check Debug Console

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
   - Follow existing code style
   - Add tests if applicable
   - Update documentation
4. **Commit your changes**
   ```bash
   git commit -m "feat: add amazing feature"
   ```
   Use conventional commits:
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation
   - `style:` Formatting
   - `refactor:` Code restructuring
   - `test:` Tests
   - `chore:` Maintenance
5. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Code Style

- **TypeScript**: Strict mode enabled
- **Formatting**: Prettier with 2-space indentation
- **Linting**: ESLint with recommended rules
- **Naming**: camelCase for variables, PascalCase for components

### Testing

```bash
# Backend API
cd backend/api
npm run test

# Frontend
cd frontend
npm run test

# Extension
cd backend/extension
npm run test
```

### Pull Request Guidelines

- Clear description of changes
- Link related issues
- Include screenshots for UI changes
- Ensure all tests pass
- Update documentation

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Gitty

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Socket.IO](https://socket.io/) - Real-time communication
- [LeetCode](https://leetcode.com/) - Coding challenges

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/abhinxvz/Gitty-Turn-your-coding-experience-into-XP/issues)
- **Discussions**: [GitHub Discussions](https://github.com/abhinxvz/Gitty-Turn-your-coding-experience-into-XP/discussions)
- **Email**: support@gitty.dev

---

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] GitHub integration
- [ ] GitLab integration
- [ ] Team battles
- [ ] Custom challenges
- [ ] Achievement badges
- [ ] Social features
- [ ] AI code review
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

<div align="center">
  <p>Made with ❤️ by developers, for developers</p>
  <p>
    <a href="https://github.com/abhinxvz/Gitty-Turn-your-coding-experience-into-XP">⭐ Star us on GitHub</a>
  </p>
</div>