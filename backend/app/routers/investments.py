from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db
from ..deps import require_roles

router = APIRouter(prefix="/investments", tags=["investments"])


def to_out(inv: models.Investment) -> schemas.InvestmentOut:
    return schemas.InvestmentOut(
        id=inv.id,
        startup_id=inv.startup_id,
        startup_name=inv.startup.name,
        sector=inv.startup.sector,
        amount=inv.amount,
        status=inv.status,
        created_at=inv.created_at,
    )


@router.post("", response_model=schemas.InvestmentOut, status_code=status.HTTP_201_CREATED)
def create_investment(
    body: schemas.InvestmentCreate,
    user: models.User = Depends(require_roles("investor")),
    db: Session = Depends(get_db),
):
    startup = db.get(models.Startup, body.startup_id)
    if startup is None:
        raise HTTPException(status_code=404, detail="Startup not found")
    remaining = startup.goal - startup.raised
    if body.amount > remaining:
        raise HTTPException(status_code=400, detail=f"Amount exceeds remaining funding goal ({remaining})")
    inv = models.Investment(user_id=user.id, startup_id=startup.id, amount=body.amount, status="pending")
    db.add(inv)
    db.commit()
    db.refresh(inv)
    return to_out(inv)


@router.get("", response_model=list[schemas.InvestmentOut])
def my_investments(
    user: models.User = Depends(require_roles("investor", "admin")),
    db: Session = Depends(get_db),
):
    rows = db.scalars(
        select(models.Investment)
        .options(joinedload(models.Investment.startup))
        .where(models.Investment.user_id == user.id)
        .order_by(models.Investment.created_at.desc(), models.Investment.id.desc())
    ).all()
    return [to_out(r) for r in rows]
