from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db
from ..deps import require_roles
from .investments import to_out

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/users", response_model=list[schemas.UserOut])
def list_users(_: models.User = Depends(require_roles("admin")), db: Session = Depends(get_db)):
    return db.scalars(select(models.User).order_by(models.User.id)).all()


@router.patch("/investments/{investment_id}", response_model=schemas.InvestmentOut)
def update_investment_status(
    investment_id: int,
    body: schemas.InvestmentStatusUpdate,
    _: models.User = Depends(require_roles("admin")),
    db: Session = Depends(get_db),
):
    """Approve or reject an investment. Completed investments count toward the startup's raised amount."""
    inv = db.scalar(
        select(models.Investment).options(joinedload(models.Investment.startup)).where(models.Investment.id == investment_id)
    )
    if inv is None:
        raise HTTPException(status_code=404, detail="Investment not found")

    old, new = inv.status, body.status
    if old != "completed" and new == "completed":
        if inv.startup.raised + inv.amount > inv.startup.goal:
            raise HTTPException(status_code=400, detail="Approving this would exceed the startup's funding goal")
        inv.startup.raised += inv.amount
    elif old == "completed" and new != "completed":
        inv.startup.raised -= inv.amount
    inv.status = new
    db.commit()
    db.refresh(inv)
    return to_out(inv)
