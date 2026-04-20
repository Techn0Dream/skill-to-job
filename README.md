# CareerPilot AI 🚀

> AI-powered Skill-to-Job Matcher with Career Readiness Intelligence

## Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS v3 + Framer Motion |
| Backend | Node.js + Express |
| AI | OpenAI GPT-4o |
| Routing | React Router v6 |

---

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your OpenAI API key
npm install
npm run dev
```

The backend runs on **http://localhost:3001**

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:5173**

> Vite proxies `/api/*` to the backend automatically — no CORS issues.

---

## Features

- ✅ Skill-to-job AI matching (GPT-4o)
- ✅ Resume text paste or PDF upload
- ✅ Self-confidence slider (0–100)
- ✅ Job match cards with % ring
- ✅ Circular career readiness gauge
- ✅ Gap meter: self-confidence vs actual readiness
- ✅ Missing skills list with priority ranking
- ✅ Step-by-step career roadmap
- ✅ Smart alerts
- ✅ Fix plan (actionable improvements)
- ✅ Interview question + answer tips
- ✅ Rejection reasons with fixes
- ✅ Next best action highlight
- ✅ Apply status badge (Not Ready / Almost Ready / Ready)
- ✅ Dark mode toggle (persisted to localStorage)
- ✅ Results saved to localStorage

---

## Security

- OpenAI API key is **never** exposed to the frontend
- All AI calls happen in the backend (`backend/server.js`)
- Key is loaded from `backend/.env` via `process.env`

---

## Project Structure

```
skill-to-job/
├── main.py              ← existing FastAPI (unchanged)
├── static/              ← existing (unchanged)
├── backend/
│   ├── server.js        ← Express + OpenAI
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── pages/       ← Home.jsx, Results.jsx
    │   ├── components/  ← 11 dashboard components
    │   ├── api/         ← analyze.js
    │   ├── hooks/       ← useAnalysis.js
    │   └── index.css    ← design system
    └── vite.config.js   ← proxies /api → :3001
```
