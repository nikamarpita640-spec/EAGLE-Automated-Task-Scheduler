# 🦅 Eagle Backend

## Setup
1. cd backend
2. npm install
3. Copy .env.example to .env and fill in values
4. npm run dev

## .env values needed
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eagle
JWT_SECRET=any_long_random_string_here

## MongoDB Setup (free)
Option A — Local: Install MongoDB Community from mongodb.com/try/download
Option B — Cloud (easier): Use MongoDB Atlas at cloud.mongodb.com (free tier)
  1. Create free cluster
  2. Get connection string
  3. Paste in MONGODB_URI

## API Endpoints
POST /api/auth/signup   — create account
POST /api/auth/login    — login, get token
GET  /api/tasks/:weekKey — get week tasks
POST /api/tasks/sync    — save week tasks
GET  /api/users/me      — get user profile
PATCH /api/users/me     — update profile
