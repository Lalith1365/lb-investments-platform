from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .routers import admin, auth, dashboard, investments, startups, watchlist

app = FastAPI(
    title="LB Investments API",
    description="Backend for the LB Investments angel investment platform.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in (auth.router, startups.router, investments.router, watchlist.router, dashboard.router, admin.router):
    app.include_router(router)


@app.get("/health", tags=["meta"])
def health():
    return {"status": "ok"}
