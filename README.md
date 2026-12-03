# LB Investments

Angel investment platform connecting investors with startups.

- `backend/`  FastAPI, SQLAlchemy, JWT authentication, 5 tables, 18 endpoints, pytest suite
- `frontend/` React, TypeScript, Tailwind, React Router, connected to the API

## Run locally
Terminal 1 (API):
```
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python seed.py --reset
uvicorn app.main:app --reload
```
Terminal 2 (website):
```
cd frontend
cp .env.example .env     # VITE_API_URL=http://127.0.0.1:8000
npm install
npm run dev
```
Open http://localhost:5173. Demo logins are printed by `seed.py` (see backend/README.md).

## Checks (also run by GitHub Actions)
```
cd backend && pytest --cov=app
cd frontend && npx tsc -p tsconfig.app.json --noEmit && npm run lint && npm run build
```

## Still on mock data
The Portfolio page, the Upcoming Events card, the Pricing page, and the LB Portfolio page are static content with no backend yet.
