# LB Investments API

FastAPI backend for the LB Investments angel investment platform. It replaces the mock data and fake login in the React frontend with a real database, JWT authentication, and role-based access.

## Stack
FastAPI, SQLAlchemy 2.0, SQLite by default (PostgreSQL by changing `DATABASE_URL`), JWT (PyJWT), bcrypt, pytest.

## Run it
```
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env            # set a long random SECRET_KEY
python seed.py --reset          # 3 demo users and 50 startups
uvicorn app.main:app --reload
```
Open http://127.0.0.1:8000/docs for the interactive API docs.

Demo logins after seeding:
- admin@lbinvestments.dev / Admin@12345
- investor@lbinvestments.dev / Investor@123
- founder@lbinvestments.dev / Founder@123

## Database (5 tables)
users, startups, team_members, investments, watchlist (unique per user and startup).

## Endpoints (18)
| Area | Endpoints |
|---|---|
| Auth | POST /auth/signup, POST /auth/login, GET /auth/me |
| Startups | GET /startups (search, multi-sector, location, year, funding range, 6 sorts, pagination), GET /startups/sectors, GET /startups/{id}, POST, PUT, DELETE /startups/{id} |
| Investments | POST /investments (minimum Rs 5,00,000), GET /investments |
| Watchlist | GET /watchlist, POST /watchlist/{id}, DELETE /watchlist/{id} |
| Dashboard | GET /dashboard/summary (computed from the database) |
| Admin | GET /admin/users, PATCH /admin/investments/{id} (approve or reject) |
| Meta | GET /health |

Roles: investor, startup, admin. Admin cannot be chosen at signup. Startup owners can edit only their own startup. Approving an investment adds it to the startup's raised amount.

## Measure your own numbers
```
pytest --cov=app                          # test count and coverage
python scripts/benchmark.py --runs 200    # run while uvicorn is running
```

## Next steps
Connect the React frontend to these endpoints, add a CI workflow, deploy, and run a usability test.
