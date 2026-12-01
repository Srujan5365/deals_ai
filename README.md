# Deals AI — The Peggy Hill Team

Real estate deals management platform with AI-assisted document processing.

## Stack

- **Frontend**: Vite + React 18 + TypeScript + Tailwind CSS v3
- **Backend**: FastAPI (Python 3.12)
- **Database**: PostgreSQL (ready to wire in; uses in-memory dummy data for the prototype)
- **Auth**: JWT (HS256, 24-hour expiry)

---

## Quick Start

### 1. Backend

```bash
cd backend

# Create a virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy env file (edit SECRET_KEY before production use)
cp .env.example .env

# Start the API server
uvicorn app.main:app --reload --port 8000
```

API will be at `http://localhost:8000`. Swagger docs at `http://localhost:8000/docs`.

### 2. Frontend

```bash
cd frontend

# Install dependencies (already done if you followed the build)
npm install

# Start dev server
npm run dev
```

Frontend will be at `http://localhost:3000`.

---

## Demo accounts (password: `demo123`)

| Role | Email |
|---|---|
| Coordinator | coordinator@peggyhill.com |
| Accounting | accounting@peggyhill.com |
| Head Office | headoffice@peggyhill.com |
| Admin | admin@peggyhill.com |

---

## Pages

| Route | Page |
|---|---|
| `/login` | Login |
| `/queue` | Deals queue |
| `/inbox` | Intake inbox |
| `/detail` | Deal workspace |
| `/qa` | Human QA review |
| `/deadlines` | Conditions & dates |
| `/finance` | Financial review |
| `/activity` | Activity & sync |
| `/settings` | Settings & design spec |

---

## Project structure

```
deals-ai/
├── frontend/           # Vite + React + TypeScript + Tailwind
│   └── src/
│       ├── components/ # Layout, Sidebar, Badge, StatsCard, Toast
│       ├── pages/      # One file per route
│       ├── context/    # AuthContext (JWT)
│       ├── api/        # axios client
│       └── types/      # TypeScript types
├── backend/            # FastAPI
│   └── app/
│       ├── routers/    # auth.py, deals.py
│       ├── schemas/    # Pydantic schemas
│       ├── auth/       # jwt.py (bcrypt + python-jose)
│       ├── dummy_data.py  # In-memory users + deals
│       └── main.py     # FastAPI app + CORS
├── Deals_AI_Visual.mp4
├── GROVA_Deals_AI_UI_UX (2).html   # Original HTML prototype
└── GROVA_Deals_Future_State_Workflow_EN (1).docx
```

---

## Connecting a real PostgreSQL database (later)

1. Set `DATABASE_URL` in `backend/.env`
2. Add SQLAlchemy models in `backend/app/models/`
3. Run `alembic upgrade head` for migrations
4. Replace `get_user_by_email` / `get_user_by_id` calls in `auth.py` with real DB queries

The frontend always uses the dummy data embedded in each page component. When ready to go live, replace those with `apiClient.get('/deals')` calls.
