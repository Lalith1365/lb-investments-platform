from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db
from ..deps import get_current_user
from .investments import to_out

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=schemas.DashboardSummary)
def summary(user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Portfolio figures computed from the investments table, not hardcoded."""
    completed = models.Investment.status == "completed"
    mine = models.Investment.user_id == user.id

    total_invested = db.scalar(select(func.coalesce(func.sum(models.Investment.amount), 0)).where(mine, completed)) or 0
    pending_amount = db.scalar(
        select(func.coalesce(func.sum(models.Investment.amount), 0)).where(mine, models.Investment.status == "pending")
    ) or 0
    active = db.scalar(select(func.count(models.Investment.id)).where(mine, completed)) or 0
    backed = db.scalar(select(func.count(func.distinct(models.Investment.startup_id))).where(mine, completed)) or 0

    by_sector = db.execute(
        select(models.Startup.sector, func.sum(models.Investment.amount))
        .join(models.Startup, models.Startup.id == models.Investment.startup_id)
        .where(mine, completed)
        .group_by(models.Startup.sector)
        .order_by(func.sum(models.Investment.amount).desc())
    ).all()
    allocation = [
        schemas.SectorAllocation(
            sector=sector,
            amount=int(amount),
            percent=round(int(amount) * 100 / total_invested, 1) if total_invested else 0.0,
        )
        for sector, amount in by_sector
    ]

    watchlist_count = db.scalar(select(func.count(models.Watchlist.id)).where(models.Watchlist.user_id == user.id)) or 0
    recent = db.scalars(
        select(models.Investment)
        .options(joinedload(models.Investment.startup))
        .where(mine)
        .order_by(models.Investment.created_at.desc(), models.Investment.id.desc())
        .limit(5)
    ).all()

    return schemas.DashboardSummary(
        total_invested=int(total_invested),
        pending_amount=int(pending_amount),
        active_investments=active,
        startups_backed=backed,
        sectors_count=len(allocation),
        watchlist_count=watchlist_count,
        allocation=allocation,
        recent_activity=[to_out(r) for r in recent],
    )
