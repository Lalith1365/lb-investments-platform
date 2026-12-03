from .conftest import signup


def test_invest_below_minimum_rejected(client, startups, investor_headers):
    res = client.post("/investments", json={"startup_id": startups[0].id, "amount": 100_000}, headers=investor_headers)
    assert res.status_code == 422


def test_investment_created_as_pending(client, startups, investor_headers):
    res = client.post("/investments", json={"startup_id": startups[0].id, "amount": 500_000}, headers=investor_headers)
    assert res.status_code == 201
    body = res.json()
    assert body["status"] == "pending"
    assert body["startup_name"] == "Alpha Pay"


def test_startup_role_cannot_invest(client, startups, startup_headers):
    res = client.post("/investments", json={"startup_id": startups[0].id, "amount": 500_000}, headers=startup_headers)
    assert res.status_code == 403


def test_invest_in_missing_startup(client, investor_headers):
    res = client.post("/investments", json={"startup_id": 9999, "amount": 500_000}, headers=investor_headers)
    assert res.status_code == 404


def test_cannot_exceed_remaining_goal(client, startups, investor_headers):
    remaining = startups[0].goal - startups[0].raised
    res = client.post("/investments", json={"startup_id": startups[0].id, "amount": remaining + 1}, headers=investor_headers)
    assert res.status_code == 400


def test_my_investments_only_shows_own(client, startups, investor_headers):
    client.post("/investments", json={"startup_id": startups[0].id, "amount": 500_000}, headers=investor_headers)
    other = signup(client, "other-investor@test.com", "investor")
    client.post("/investments", json={"startup_id": startups[1].id, "amount": 600_000}, headers=other)
    mine = client.get("/investments", headers=investor_headers).json()
    assert len(mine) == 1
    assert mine[0]["amount"] == 500_000


def test_admin_approval_updates_raised_and_investor_count(client, startups, investor_headers, admin_headers):
    inv = client.post("/investments", json={"startup_id": startups[0].id, "amount": 1_000_000}, headers=investor_headers).json()
    before = client.get(f"/startups/{startups[0].id}").json()
    assert before["raised"] == 10_000_000 and before["investor_count"] == 0

    res = client.patch(f"/admin/investments/{inv['id']}", json={"status": "completed"}, headers=admin_headers)
    assert res.status_code == 200
    after = client.get(f"/startups/{startups[0].id}").json()
    assert after["raised"] == 11_000_000
    assert after["investor_count"] == 1

    client.patch(f"/admin/investments/{inv['id']}", json={"status": "rejected"}, headers=admin_headers)
    reverted = client.get(f"/startups/{startups[0].id}").json()
    assert reverted["raised"] == 10_000_000


def test_only_admin_can_change_status(client, startups, investor_headers):
    inv = client.post("/investments", json={"startup_id": startups[0].id, "amount": 500_000}, headers=investor_headers).json()
    res = client.patch(f"/admin/investments/{inv['id']}", json={"status": "completed"}, headers=investor_headers)
    assert res.status_code == 403


def test_dashboard_computed_from_database(client, startups, investor_headers, admin_headers):
    empty = client.get("/dashboard/summary", headers=investor_headers).json()
    assert empty["total_invested"] == 0 and empty["allocation"] == []

    a = client.post("/investments", json={"startup_id": startups[0].id, "amount": 1_500_000}, headers=investor_headers).json()
    b = client.post("/investments", json={"startup_id": startups[1].id, "amount": 500_000}, headers=investor_headers).json()
    client.post("/investments", json={"startup_id": startups[2].id, "amount": 700_000}, headers=investor_headers)
    client.patch(f"/admin/investments/{a['id']}", json={"status": "completed"}, headers=admin_headers)
    client.patch(f"/admin/investments/{b['id']}", json={"status": "completed"}, headers=admin_headers)

    summary = client.get("/dashboard/summary", headers=investor_headers).json()
    assert summary["total_invested"] == 2_000_000
    assert summary["pending_amount"] == 700_000
    assert summary["active_investments"] == 2
    assert summary["startups_backed"] == 2
    assert summary["sectors_count"] == 2
    fintech = next(x for x in summary["allocation"] if x["sector"] == "FinTech")
    assert fintech["percent"] == 75.0
    assert len(summary["recent_activity"]) == 3


def test_watchlist_add_list_remove(client, startups, investor_headers):
    sid = startups[0].id
    assert client.post(f"/watchlist/{sid}", headers=investor_headers).status_code == 201
    assert client.post(f"/watchlist/{sid}", headers=investor_headers).status_code == 409
    listed = client.get("/watchlist", headers=investor_headers).json()
    assert [s["id"] for s in listed] == [sid]
    assert client.delete(f"/watchlist/{sid}", headers=investor_headers).status_code == 204
    assert client.delete(f"/watchlist/{sid}", headers=investor_headers).status_code == 404
    assert client.get("/watchlist", headers=investor_headers).json() == []


def test_watchlist_requires_login_and_valid_startup(client, startups, investor_headers):
    assert client.get("/watchlist").status_code == 401
    assert client.post("/watchlist/9999", headers=investor_headers).status_code == 404


def test_health(client):
    assert client.get("/health").json() == {"status": "ok"}
