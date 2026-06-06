# AI Recruiter Copilot

**Resume screening, candidate ranking, and interview preparation powered by AI.**

A full-stack SaaS-style hiring assistant built for HR teams, recruiters, and hiring managers. Upload resumes, paste a job description, and get AI-ranked candidates with skill gaps, interview questions, and exportable reports — using **free local AI models** (no OpenAI API key required).

---

## Features

- **Real AI analysis** — semantic matching via `all-MiniLM-L6-v2` (sentence-transformers)
- **Resume parsing** — PDF, DOC, DOCX, TXT extraction
- **Match scoring** — 60% semantic + 30% skills + 10% keyword overlap
- **Skill gap analysis** — matched vs missing skills from a curated tech list
- **Interview questions** — dynamically generated per candidate
- **Candidate dashboard** — filters, sorting, search, detail modals
- **Reports & exports** — PDF, CSV, JSON downloads
- **Demo mode** — one-click portfolio demo with 5 AI/ML candidate profiles
- **Dark/light theme** — persisted in localStorage
- **Fully responsive** — desktop sidebar, mobile bottom nav

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite, Tailwind CSS, React Router, Lucide Icons |
| **Backend** | FastAPI, Python 3.11+ |
| **AI/ML** | sentence-transformers (`all-MiniLM-L6-v2`), scikit-learn |
| **Parsing** | pdfplumber, python-docx |
| **Storage** | localStorage (frontend state persistence) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                        │
│  Landing · Dashboard · Screening · Candidates · Reports  │
│         localStorage · Demo Mode · PDF Export            │
└────────────────────────┬────────────────────────────────┘
                         │ POST /api/screening/analyze
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   FastAPI Backend                        │
│  parser.py → skills.py → scoring.py → analyzer.py       │
│         pdfplumber · MiniLM embeddings · cosine sim      │
└─────────────────────────────────────────────────────────┘
```

---

## Screenshots

> Add screenshots here for your portfolio README:

| Landing Page | Dashboard | Candidate Results |
|:---:|:---:|:---:|
| _screenshot-landing.png_ | _screenshot-dashboard.png_ | _screenshot-candidates.png_ |

| New Screening | Candidate Detail | Reports |
|:---:|:---:|:---:|
| _screenshot-screening.png_ | _screenshot-modal.png_ | _screenshot-reports.png_ |

---

## Quick Start

### Frontend

```bash
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:5173**

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

API docs: **http://localhost:8000/docs**

> First run downloads the MiniLM model (~90MB). Startup preloads the model automatically.

### Demo Mode (no backend needed)

Click **Load Demo Data** on the Dashboard or **View Demo** on the landing page to instantly explore with 5 AI/ML candidate profiles.

---

## Environment Variables

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:8000
```

### Backend (`backend/.env` — optional)

```env
BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/api/screening/analyze` | Analyze resumes against JD |

**`POST /api/screening/analyze`** accepts multipart form data:

| Field | Type | Required |
|-------|------|----------|
| `job_description` | string | Yes (or `jd_file`) |
| `jd_file` | file | Optional |
| `resumes` | file(s) | Yes |

**Scoring:** 60% semantic similarity · 30% skill match · 10% keyword overlap

**Fit categories:** Strong Fit (≥85%) · Good Fit (≥70%) · Needs Review (<70%)

---

## Project Structure

```
├── src/                     # React frontend
│   ├── api/                 # API client
│   ├── components/          # UI components
│   ├── context/             # React context (screening, settings, theme)
│   ├── data/                # Demo & mock data
│   ├── pages/               # Route pages
│   └── utils/               # Analytics, export, PDF, validation
├── backend/                 # FastAPI backend
│   ├── main.py
│   ├── services/            # parser, analyzer, skills, scoring
│   └── utils/
├── .env.example
└── README.md
```

---

## Future Improvements

- [ ] Vector database for semantic resume search across screenings
- [ ] OpenAI / Hugging Face model provider toggle (Settings UI ready)
- [ ] Email candidate report sharing
- [ ] Team workspaces and multi-user auth
- [ ] Chart.js / Recharts live analytics
- [ ] Bias-safe anonymization pipeline in backend
- [ ] Docker Compose one-command deploy

---

## Portfolio Description

> Copy for LinkedIn or Upwork:

**AI Recruiter Copilot** — A full-stack AI hiring platform I built with React, FastAPI, and local sentence-transformers. It screens resumes against job descriptions, ranks candidates by semantic match score, extracts skill gaps, and generates tailored interview questions — all without paid API keys. Features include drag-and-drop upload, real-time analysis, PDF/CSV/JSON exports, demo mode for instant portfolio showcases, and a premium responsive SaaS UI with dark mode. Built with production-ready architecture separating parser, scoring, and analysis services for easy backend extension.

---

## License

MIT
