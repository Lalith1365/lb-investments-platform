from .conftest import signup


def test_signup_returns_token_and_user(client):
    res = client.post("/auth/signup", json={"name": "Asha", "email": "Asha@Test.com", "password": "Password123"})
    assert res.status_code == 201
    body = res.json()
    assert body["token_type"] == "bearer"
    assert body["user"]["email"] == "asha@test.com"
    assert body["user"]["role"] == "investor"
    assert "hashed_password" not in body["user"]


def test_duplicate_email_rejected(client):
    signup(client, "dup@test.com")
    res = client.post("/auth/signup", json={"name": "Again", "email": "dup@test.com", "password": "Password123"})
    assert res.status_code == 409


def test_cannot_self_assign_admin_role(client):
    res = client.post(
        "/auth/signup", json={"name": "Sneaky", "email": "s@test.com", "password": "Password123", "role": "admin"}
    )
    assert res.status_code == 422


def test_short_password_rejected(client):
    res = client.post("/auth/signup", json={"name": "Asha", "email": "a@test.com", "password": "short"})
    assert res.status_code == 422


def test_login_success_and_wrong_password(client):
    signup(client, "login@test.com", password="Password123")
    ok = client.post("/auth/login", json={"email": "login@test.com", "password": "Password123"})
    assert ok.status_code == 200
    bad = client.post("/auth/login", json={"email": "login@test.com", "password": "WrongPass123"})
    assert bad.status_code == 401
    unknown = client.post("/auth/login", json={"email": "nobody@test.com", "password": "Password123"})
    assert unknown.status_code == 401


def test_me_requires_valid_token(client, investor_headers):
    assert client.get("/auth/me").status_code == 401
    assert client.get("/auth/me", headers={"Authorization": "Bearer not-a-token"}).status_code == 401
    res = client.get("/auth/me", headers=investor_headers)
    assert res.status_code == 200
    assert res.json()["email"] == "investor@test.com"


def test_admin_endpoint_blocked_for_non_admin(client, investor_headers, admin_headers):
    assert client.get("/admin/users", headers=investor_headers).status_code == 403
    res = client.get("/admin/users", headers=admin_headers)
    assert res.status_code == 200
    assert len(res.json()) >= 2
