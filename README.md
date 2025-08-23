
# EngNova: IELTS Preparation App

**EngNova** is a full-stack web application to help users prepare for the IELTS exam, featuring interactive practice for Reading, Writing, Listening, and Speaking skills.

## Features

- Modern Next.js frontend (React, TypeScript, Tailwind CSS)
- FastAPI backend (Python) with RESTful endpoints
- Skill-based navigation and practice pages
- IELTS vocabulary API and scoring endpoint
- CORS enabled for frontend-backend communication
- Ready for AI-powered content generation (Ollama, GPT-OSS, or cloud LLMs)

## Project Structure

- `app/` — Next.js frontend (pages for each IELTS skill)
- `backend/` — FastAPI backend (`app.py`)
- `public/` — Static assets
- Project config: `package.json`, `tsconfig.json`, etc.

## Getting Started

### 1. Frontend (Next.js)

```bash
cd EngNova
npm install
npm run dev
# Visit http://localhost:3000
```

### 2. Backend (FastAPI)

```bash
cd backend
pip install fastapi uvicorn
uvicorn app:app --reload
# API runs at http://localhost:8000
```

## API Endpoints

- `GET /api/vocabulary` — All IELTS vocabulary
- `GET /api/vocabulary/{skill}` — Vocabulary by skill (reading, writing, etc.)
- `POST /api/score` — Simple answer scoring

## Future Plans

- Integrate AI for dynamic IELTS content (Ollama, GPT-OSS, AWS SageMaker, etc.)
- Expand practice pages for all skills
- Add user authentication and progress tracking

---

**EngNova** is designed for easy learning, extensibility, and real-world IELTS practice.
