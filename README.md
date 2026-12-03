<div align="center">

<img src="frontend/public/calmsense-logo-horizontal-tagline.png" alt="CalmSense AI Logo" width="380" />

<h3>Mindful Emotional Wellness & Behavioral Signal Awareness</h3>

<p>
  <strong>CalmSense AI</strong> bridges gentle self-reflection, behavioral signal awareness, and evidence-inspired grounding practices in a calm, privacy-first sanctuary.
</p>

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?style=flat-square&logo=framer&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.143-009688?style=flat-square&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-RLS_Protected-336791?style=flat-square&logo=postgresql&logoColor=white)

</div>

---

> [!IMPORTANT]
> **Non-Diagnostic Wellness Notice:** CalmSense AI is an exploratory behavioral reflection and self-awareness companion. It **does not** provide medical diagnoses, clinical assessments, psychotherapy, or emergency crisis intervention. If you are experiencing acute distress or immediate danger, please contact a qualified healthcare professional or your local emergency services.

---

## ✨ Overview

**CalmSense AI** empowers individuals to recognize early emotional and physiological stress signals before overwhelm accumulates. By combining structured self-check-ins, reflective journaling analysis, client-side vocal pacing awareness, and interactive somatic exercises, the platform encourages gentle autonomic regulation at your own pace.

---

## 🌟 Key Features

- **🎨 Serene, Motion-Enhanced Interface**
  - Smooth, accessible animations powered by **Framer Motion** (respecting `prefers-reduced-motion`).
  - Interactive landing experience featuring **Watch Our Story** video modal, **Holistic Balance Hub**, **Trust & Safety** deep-dive modals, **User Perspectives** carousel, and an **FAQ** accordion.
- **📝 Mindful Journal & Reflection Analysis**
  - Combines structured tension/mental-state check-ins with free-form reflection notes.
  - Synthesizes emotional themes, cautious pacing observations, supportive reflections, and tailored grounding suggestions via the FastAPI backend.
- **🤖 Empathetic AI Wellness Companion**
  - Conversational companion designed around warm, non-judgmental validation and practical somatic cues.
  - Persists private multi-turn dialogue history with user-level isolation and one-click history clearing.
- **🎙️ Guided Vocal Expression Check-In**
  - Browser-based exploration of speech cadence, rhythm, and pause balance without storing or uploading raw voice recordings.
- **🌬️ Evidence-Inspired Grounding Studio**
  - Interactive **Box Breathing (4–4–4–4)** protocol, **4–7–8 Deep Relaxation**, and **5–4–3–2–1 Sensory Grounding** exercises.
- **📊 Personal Dashboard & Longitudinal Trends**
  - Interactive charts (**Recharts**) tracking Calm Index trajectories, nervous system balance breakdowns, and chronological assessment history.
- **🔒 Privacy-First Architecture & Isolation**
  - Authenticated session management with strict Row-Level Security (RLS) so each user owns and accesses only their personal records.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4, Framer Motion, Recharts, Lucide Icons |
| **Backend** | Python 3.12+, FastAPI, Uvicorn, Pydantic v2, HTTPX (Async) |
| **Database & Auth** | PostgreSQL with Row-Level Security (RLS) & JWT Bearer Authentication |
| **AI & NLP** | Cloud-hosted LLM inference via FastAPI backend + client-side Web Audio API exploration |

---

## 📂 Project Structure

```text
CalmSense-AI/
├── ai-models/                              # Experimental ML & behavioral signal modules
│   ├── facial/                             # Facial ease cue exploration
│   ├── multimodal/                         # Multi-signal fusion prototypes
│   ├── text/                               # Text reflection analysis modules
│   └── voice/                              # Vocal prosody exploration
│
├── backend/                                # FastAPI REST backend service
│   ├── app/
│   │   ├── api/
│   │   │   ├── endpoints/
│   │   │   │   ├── assessment.py           # Journal analysis & scoring endpoint
│   │   │   │   └── companion.py            # AI Wellness Companion chat endpoint
│   │   │   └── router.py                   # API route aggregator (/api)
│   │   ├── core/
│   │   │   ├── auth.py                     # Session verification & user-scoped DB client
│   │   │   └── config.py                   # Environment loader & CORS settings
│   │   ├── models/                         # Domain data models
│   │   ├── schemas/
│   │   │   ├── assessment.py               # Request/response schemas for check-ins
│   │   │   └── companion.py                # Request/response schemas for companion chat
│   │   ├── services/
│   │   │   └── nvidia_client.py            # Async inference client & safety prompts
│   │   └── main.py                         # FastAPI application entrypoint & health check
│   ├── migrations/
│   │   └── 20261105000000_calmsense_initial_schema.sql
│   ├── tests/
│   │   ├── test_assessment.py              # Journal scoring, schema & auth tests
│   │   └── test_companion.py               # Companion schema, tag parsing & auth tests
│   └── requirements.txt                    # Python dependencies
│
├── frontend/                               # React + Vite web application
│   ├── public/                             # Static brand logos, favicons & story video
│   ├── src/
│   │   ├── assets/                         # Bundled visual assets
│   │   ├── components/
│   │   │   ├── common/                     # Shared UI primitives (Button, Card, Modal, Logo...)
│   │   │   ├── dashboard/                  # Dashboard metric & quick-action cards
│   │   │   ├── forms/                      # Form inputs & sliders
│   │   │   ├── landing/                    # Modular landing page sections & modals
│   │   │   └── layout/                     # Navbar, Sidebar, Header & Footer
│   │   ├── context/
│   │   │   └── AuthContext.jsx             # Global authentication & profile state
│   │   ├── data/                           # Static landing content & exercise prompts
│   │   ├── hooks/                          # Custom React hooks
│   │   ├── layouts/                        # Public, Auth & App workspace layouts
│   │   ├── lib/                            # Client-side database/auth connector
│   │   ├── pages/
│   │   │   ├── Analytics/                  # Longitudinal wellness charts & trends
│   │   │   ├── Assessment/                 # Intro, Text Journal & Voice check-in pages
│   │   │   ├── Auth/                       # Login, Signup & Password recovery
│   │   │   ├── Dashboard/                  # User home overview
│   │   │   ├── Exercises/                  # Breathing & grounding practice studio
│   │   │   ├── History/                    # Chronological check-in logs
│   │   │   ├── Landing/                    # Public landing page
│   │   │   ├── NotFound/                   # 404 fallback page
│   │   │   ├── Profile/                    # User profile management
│   │   │   ├── Results/                    # Post-check-in reflection summary view
│   │   │   ├── Settings/                   # Privacy & application preferences
│   │   │   └── Support/                    # Live AI Wellness Companion chat
│   │   ├── services/                       # Frontend API & persistence services
│   │   ├── utils/                          # Formatting helpers & safety disclaimers
│   │   ├── App.jsx                         # Application router & layouts
│   │   └── main.jsx                        # React root mount
│   ├── index.html                          # HTML document template
│   ├── package.json                        # Node scripts & frontend dependencies
│   └── vite.config.js                      # Vite bundler & Tailwind configuration
│
├── tests/                                  # Project-level integration tests
├── .env.example                            # Root environment template
├── .gitignore                              # Excludes secrets, environments & build artifacts
└── README.md                               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` and **npm**
- **Python** `3.11+`

### 1. Clone the Repository
```bash
git clone https://github.com/tanishasamanta14/CalmSense-AI.git
cd CalmSense-AI
```

### 2. Environment Setup
Prepare your local environment configuration files inside `backend/` and `frontend/` using the provided `.env.example` templates before starting the servers. *(Keep all environment files strictly local; `.env` files are automatically ignored by Git.)*

### 3. Backend Setup & Run
```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS / Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
- Backend API: `http://localhost:8000`
- Interactive API Docs (Swagger): `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

### 4. Frontend Setup & Run
Open a new terminal in the repository root:
```bash
cd frontend
npm install
npm run dev
```
- Web Application: `http://localhost:5173`

---

## 🧪 Verification & Testing

### Backend Unit Tests
Run from the repository root with `backend` in `PYTHONPATH`:
```bash
# Windows PowerShell
$env:PYTHONPATH="backend"; backend\venv\Scripts\python.exe -m unittest discover -s backend/tests

# macOS / Linux
PYTHONPATH=backend python -m unittest discover -s backend/tests
```

### Frontend Linting & Production Build
```bash
npm --prefix frontend run lint
npm --prefix frontend run build
```

---

## 🛡️ Trust, Safety & Privacy Principles

- **Zero Medical Diagnosis:** All metrics (such as the Calmness Index) are strictly exploratory indicators for personal mindfulness, not clinical evaluations.
- **No Advertising or Data Selling:** Personal journal entries and conversation records are never sold, rented, or used for third-party advertising.
- **User Isolation:** Database tables enforce strict Row-Level Security policies so authenticated users can view and manage only their own data.
- **Secret Protection:** All inference credentials and service configurations remain isolated on the backend and are never exposed to client bundles or application logs.
