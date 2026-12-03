import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import models
from app.database import Base, get_db
from app.main import app
from app.security import hash_password


@pytest.fixture()
def db_session():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    session = sessionmaker(bind=engine, autoflush=False)()
    yield session
    session.close()
    engine.dispose()


@pytest.fixture()
def client(db_session):
    def override():
        yield db_session

    app.dependency_overrides[get_db] = override
    yield TestClient(app)
    app.dependency_overrides.clear()


def signup(client, email, role="investor", name="Test User", password="Password123"):
    res = client.post("/auth/signup", json={"name": name, "email": email, "password": password, "role": role})
    assert res.status_code == 201, res.text
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


@pytest.fixture()
def investor_headers(client):
    return signup(client, "investor@test.com", "investor")


@pytest.fixture()
def startup_headers(client):
    return signup(client, "founder@test.com", "startup")


@pytest.fixture()
def admin_headers(client, db_session):
    db_session.add(models.User(name="Admin", email="admin@test.com", hashed_password=hash_password("Password123"), role="admin"))
    db_session.commit()
    res = client.post("/auth/login", json={"email": "admin@test.com", "password": "Password123"})
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


@pytest.fixture()
def startups(db_session):
    data = [
        ("Alpha Pay", "FinTech", "Hyderabad", 2021, 10_000_000, 50_000_000, "Digital payments for small shops."),
        ("Beta Learn", "EdTech", "Bangalore", 2019, 20_000_000, 40_000_000, "Adaptive learning for school students."),
        ("Gamma Health", "HealthTech", "Hyderabad", 2022, 5_000_000, 30_000_000, "Remote patient monitoring devices."),
        ("Delta AI", "AI & ML", "Mumbai", 2020, 30_000_000, 60_000_000, "Machine learning for supply chains."),
        ("Epsilon Pay Labs", "FinTech", "Pune", 2018, 15_000_000, 45_000_000, "Credit scoring for gig workers."),
    ]
    rows = [
        models.Startup(name=n, sector=s, location=l, founded_year=y, raised=r, goal=g, description=d)
        for n, s, l, y, r, g, d in data
    ]
    db_session.add_all(rows)
    db_session.commit()
    return rows
