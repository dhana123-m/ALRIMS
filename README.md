# ALRIMS

**AI-Powered Lunar Resource Intelligence & Mission Planning System**

ALRIMS is a full-stack web application for lunar resource intelligence and mission planning. It pairs a FastAPI + PostgreSQL backend with a React/TypeScript mission-control dashboard featuring maps, charts, alerts, and role-based access control.

## Features

- **Authentication** — user registration and login with JWT access tokens, bcrypt password hashing, and a `/auth/me` profile endpoint
- **Role-based access** — `Admin`, `Scientist`, and `Analyst` roles; protected admin routes enforced on both server and client
- **Mission dashboard** — resource stat cards, mission charts (Plotly), recent mission table, and mission status widgets
- **Lunar map panel** — interactive mapping with Leaflet / React Leaflet
- **Alerts & monitoring** — alert panel, mission clock, backend health check
- **Database layer** — SQLAlchemy ORM, PostgreSQL connection, Alembic migration setup
- **Modern UI** — React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, React Router 7

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, Axios, Leaflet, Plotly, Framer Motion |
| Backend | FastAPI, SQLAlchemy, Pydantic, Alembic, PostgreSQL, python-jose, passlib/bcrypt |
| Tooling | npm, ESLint, Python virtualenv, Uvicorn |

## Project Structure

```text
ALRIMS/
├── backend/
│   ├── alembic/              # Migration scripts
│   ├── app/
│   │   ├── core/             # Settings (environment configuration)
│   │   ├── database/         # SQLAlchemy engine & session
│   │   ├── models/           # ORM models (users)
│   │   ├── routers/          # API routes (auth, admin)
│   │   ├── schemas/          # Pydantic request/response models
│   │   ├── security/         # JWT, hashing, auth dependencies, roles
│   │   ├── services/         # Business logic
│   │   └── utils/            # Shared enums
│   ├── alembic.ini
│   ├── requirements.txt
│   └── main.py (app entrypoint: app/main.py)
├── database/
│   ├── schema.sql
│   └── seed.sql
└── frontend/
    └── src/
        ├── auth/             # Auth context, service, protected routes
        ├── components/       # Dashboard, charts, cards, layout UI
        ├── pages/            # Login and Dashboard pages
        ├── services/         # API and dashboard services
        └── types/            # Shared TypeScript types
```

## Prerequisites

- Python 3.10+
- Node.js 20+ and npm
- PostgreSQL 14+ (running locally or accessible remotely)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/dhana123-m/ALRIMS.git
cd ALRIMS
```

### 2. Set up the backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows (PowerShell)
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `backend/.env` (this file is gitignored):

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=alrims
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password

SECRET_KEY=replace_with_a_long_random_string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

> Generate a strong secret with: `python -c "import secrets; print(secrets.token_urlsafe(32))"`

Create the PostgreSQL database, then start the API:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Tables are created automatically on startup via `Base.metadata.create_all`. Interactive API docs are available at <http://localhost:8000/docs>.

### 3. Set up the frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Open <http://localhost:5173> and sign in with a registered account.

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | Project status |
| `GET` | `/health` | No | Backend/database health check |
| `POST` | `/auth/register` | No | Register a new user |
| `POST` | `/auth/login` | No | Obtain a bearer token |
| `GET` | `/auth/me` | Bearer | Current user profile |
| `GET` | `/admin/dashboard` | Bearer (Admin) | Admin-only dashboard payload |

## Useful Commands

**Backend** (from `backend/`):

```bash
uvicorn app.main:app --reload          # run dev server
alembic revision --autogenerate -m "description"  # create migration
alembic upgrade head                  # apply migrations
```

**Frontend** (from `frontend/`):

```bash
npm run dev       # development server
npm run build     # type-check and production build
npm run preview   # preview production build
npm run lint      # ESLint checks
```

## Notes

- `.env` files, virtual environments, `node_modules/`, bytecode, and build output are excluded by `.gitignore`. Never commit credentials or secret keys.
- `database/schema.sql` and `database/seed.sql` are placeholders for future SQL-based setup; the current application manages tables through SQLAlchemy/Alembic.
- The API uses a Bearer token: send `Authorization: Bearer <access_token>` on protected requests.

## License

Add a license file (e.g. MIT) if you plan to share or open-source this project.
