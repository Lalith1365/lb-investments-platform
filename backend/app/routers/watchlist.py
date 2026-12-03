from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from .. import models, schemas
from ..database import get_db
from ..deps import get_current_user
from .startups import investor_counts, to_out

router = APIRouter(prefix="/watchlist", tags=["watchlist"])


@router.get("", response_model=list[schemas.StartupOut])
def get_watchlist(user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    startups = db.scalars(
        select(models.Startup)
        .join(models.Watchlist, models.Watchlist.startup_id == models.Startup.id)
        .options(selectinload(models.Startup.team))
        .where(models.Watchlist.user_id == user.id)
        .order_by(models.Watchlist.created_at.desc(), models.Watchlist.id.desc())
    ).all()
    counts = investor_counts(db, [s.id for s in startups])
    return [to_out(s, counts) for s in startups]


@router.post("/{startup_id}", status_code=status.HTTP_201_CREATED)
def add_to_watchlist(startup_id: int, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if db.get(models.Startup, startup_id) is None:
        raise HTTPException(status_code=404, detail="Startup not found")
    existing = db.scalar(
        select(models.Watchlist).where(
            models.Watchlist.user_id == user.id, models.Watchlist.startup_id == startup_id
        )
    )
    if existing:
        raise HTTPException(status_code=409, detail="Already in watchlist")
    db.add(models.Watchlist(user_id=user.id, startup_id=startup_id))
    db.commit()
    return {"startup_id": startup_id, "watching": True}


@router.delete("/{startup_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_from_watchlist(startup_id: int, user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.scalar(
        select(models.Watchlist).where(
            models.Watchlist.user_id == user.id, models.Watchlist.startup_id == startup_id
        )
    )
    if item is None:
        raise HTTPException(status_code=404, detail="Not in watchlist")
    db.delete(item)
    db.commit()
