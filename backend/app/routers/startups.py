import math
from enum import Enum

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from .. import models, schemas
from ..constants import SECTORS
from ..database import get_db
from ..deps import require_roles

router = APIRouter(prefix="/startups", tags=["startups"])


class SortBy(str, Enum):
    newest = "newest"
    oldest = "oldest"
    funding_high = "funding-high"
    funding_low = "funding-low"
    name_asc = "name-asc"
    name_desc = "name-desc"


SORT_COLUMNS = {
    SortBy.newest: models.Startup.founded_year.desc(),
    SortBy.oldest: models.Startup.founded_year.asc(),
    SortBy.funding_high: models.Startup.raised.desc(),
    SortBy.funding_low: models.Startup.raised.asc(),
    SortBy.name_asc: models.Startup.name.asc(),
    SortBy.name_desc: models.Startup.name.desc(),
}


def investor_counts(db: Session, startup_ids: list[int]) -> dict[int, int]:
    if not startup_ids:
        return {}
    rows = db.execute(
        select(models.Investment.startup_id, func.count(func.distinct(models.Investment.user_id)))
        .where(models.Investment.startup_id.in_(startup_ids), models.Investment.status == "completed")
        .group_by(models.Investment.startup_id)
    ).all()
    return {startup_id: count for startup_id, count in rows}


def to_out(startup: models.Startup, counts: dict[int, int]) -> schemas.StartupOut:
    out = schemas.StartupOut.model_validate(startup)
    out.investor_count = counts.get(startup.id, 0)
    return out


def validate_sector(sector: str) -> None:
    if sector not in SECTORS:
        raise HTTPException(status_code=422, detail=f"Unknown sector. Allowed: {', '.join(SECTORS)}")


def can_modify(user: models.User, startup: models.Startup) -> bool:
    return user.role == "admin" or (user.role == "startup" and startup.owner_id == user.id)


@router.get("", response_model=schemas.StartupPage)
def list_startups(
    q: str | None = Query(default=None, description="Search name and description"),
    sector: list[str] = Query(default=[]),
    location: str | None = None,
    founded_year: int | None = None,
    featured: bool | None = None,
    min_raised: int | None = Query(default=None, ge=0),
    max_raised: int | None = Query(default=None, ge=0),
    sort_by: SortBy = SortBy.newest,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=9, ge=1, le=50),
    db: Session = Depends(get_db),
):
    stmt = select(models.Startup)
    if q:
        pattern = f"%{q.strip()}%"
        stmt = stmt.where(models.Startup.name.ilike(pattern) | models.Startup.description.ilike(pattern))
    if sector:
        stmt = stmt.where(models.Startup.sector.in_(sector))
    if location:
        stmt = stmt.where(models.Startup.location.ilike(location.strip()))
    if founded_year:
        stmt = stmt.where(models.Startup.founded_year == founded_year)
    if featured is not None:
        stmt = stmt.where(models.Startup.featured == featured)
    if min_raised is not None:
        stmt = stmt.where(models.Startup.raised >= min_raised)
    if max_raised is not None:
        stmt = stmt.where(models.Startup.raised <= max_raised)

    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    rows = db.scalars(
        stmt.options(selectinload(models.Startup.team))
        .order_by(SORT_COLUMNS[sort_by], models.Startup.id)
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    counts = investor_counts(db, [s.id for s in rows])
    return schemas.StartupPage(
        items=[to_out(s, counts) for s in rows],
        total=total,
        page=page,
        page_size=page_size,
        pages=math.ceil(total / page_size) if total else 0,
    )


@router.get("/sectors", response_model=list[str])
def list_sectors():
    return SECTORS


@router.get("/{startup_id}", response_model=schemas.StartupOut)
def get_startup(startup_id: int, db: Session = Depends(get_db)):
    startup = db.get(models.Startup, startup_id)
    if startup is None:
        raise HTTPException(status_code=404, detail="Startup not found")
    return to_out(startup, investor_counts(db, [startup.id]))


@router.post("", response_model=schemas.StartupOut, status_code=status.HTTP_201_CREATED)
def create_startup(
    body: schemas.StartupCreate,
    user: models.User = Depends(require_roles("startup", "admin")),
    db: Session = Depends(get_db),
):
    validate_sector(body.sector)
    data = body.model_dump(exclude={"team"})
    startup = models.Startup(**data, raised=0, owner_id=user.id)
    startup.team = [models.TeamMember(**m.model_dump()) for m in body.team]
    db.add(startup)
    db.commit()
    db.refresh(startup)
    return to_out(startup, {})


@router.put("/{startup_id}", response_model=schemas.StartupOut)
def update_startup(
    startup_id: int,
    body: schemas.StartupUpdate,
    user: models.User = Depends(require_roles("startup", "admin")),
    db: Session = Depends(get_db),
):
    startup = db.get(models.Startup, startup_id)
    if startup is None:
        raise HTTPException(status_code=404, detail="Startup not found")
    if not can_modify(user, startup):
        raise HTTPException(status_code=403, detail="You can only edit your own startup")
    changes = body.model_dump(exclude_unset=True)
    if "sector" in changes and changes["sector"] is not None:
        validate_sector(changes["sector"])
    for field, value in changes.items():
        if value is not None:
            setattr(startup, field, value)
    db.commit()
    db.refresh(startup)
    return to_out(startup, investor_counts(db, [startup.id]))


@router.delete("/{startup_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_startup(
    startup_id: int,
    user: models.User = Depends(require_roles("startup", "admin")),
    db: Session = Depends(get_db),
):
    startup = db.get(models.Startup, startup_id)
    if startup is None:
        raise HTTPException(status_code=404, detail="Startup not found")
    if not can_modify(user, startup):
        raise HTTPException(status_code=403, detail="You can only delete your own startup")
    db.delete(startup)
    db.commit()
