from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from .constants import MIN_INVESTMENT

InvestmentStatus = Literal["pending", "completed", "rejected"]


class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=72)
    role: Literal["investor", "startup"] = "investor"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(max_length=72)


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: EmailStr
    role: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class TeamMemberIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    role: str = Field(min_length=1, max_length=80)


class TeamMemberOut(TeamMemberIn):
    model_config = ConfigDict(from_attributes=True)
    id: int


class StartupCreate(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    sector: str
    description: str = Field(min_length=10)
    location: str = Field(min_length=2, max_length=80)
    founded_year: int = Field(ge=1990, le=2100)
    goal: int = Field(gt=0)
    website: str | None = None
    featured: bool = False
    team: list[TeamMemberIn] = []


class StartupUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=160)
    sector: str | None = None
    description: str | None = Field(default=None, min_length=10)
    location: str | None = Field(default=None, min_length=2, max_length=80)
    founded_year: int | None = Field(default=None, ge=1990, le=2100)
    goal: int | None = Field(default=None, gt=0)
    website: str | None = None
    featured: bool | None = None


class StartupOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    sector: str
    description: str
    location: str
    founded_year: int
    raised: int
    goal: int
    website: str | None
    featured: bool
    investor_count: int = 0
    team: list[TeamMemberOut] = []


class StartupPage(BaseModel):
    items: list[StartupOut]
    total: int
    page: int
    page_size: int
    pages: int


class InvestmentCreate(BaseModel):
    startup_id: int
    amount: int = Field(ge=MIN_INVESTMENT, description="Amount in rupees, minimum Rs 5,00,000")


class InvestmentOut(BaseModel):
    id: int
    startup_id: int
    startup_name: str
    sector: str
    amount: int
    status: InvestmentStatus
    created_at: datetime


class InvestmentStatusUpdate(BaseModel):
    status: InvestmentStatus


class SectorAllocation(BaseModel):
    sector: str
    amount: int
    percent: float


class DashboardSummary(BaseModel):
    total_invested: int
    pending_amount: int
    active_investments: int
    startups_backed: int
    sectors_count: int
    watchlist_count: int
    allocation: list[SectorAllocation]
    recent_activity: list[InvestmentOut]
