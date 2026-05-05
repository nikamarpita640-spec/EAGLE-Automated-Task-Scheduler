# 🦅 Eagle — Setup Guide

## One-Time Setup

### Step 1 — Install all dependencies
```bash
# Root folder
npm install

# Backend
cd backend && npm install && cd ..
```

### Step 2 — Create backend .env
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/eagle
JWT_SECRET=any_long_random_string
```

---

## Run (single terminal)
```bash
npm run dev
```

Starts both → frontend: http://localhost:5173 | backend: http://localhost:5000

---

## Bugs Fixed
- server.js was corrupted (auth.js merged into it)
- Vite proxy was pointing to port 5001, backend runs on 5000
- concurrently added so one npm run dev starts everything
