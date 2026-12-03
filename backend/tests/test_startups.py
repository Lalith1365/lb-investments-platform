def test_list_defaults_and_pagination(client, startups):
    res = client.get("/startups", params={"page_size": 2})
    body = res.json()
    assert res.status_code == 200
    assert body["total"] == 5
    assert body["pages"] == 3
    assert len(body["items"]) == 2
    page3 = client.get("/startups", params={"page_size": 2, "page": 3}).json()
    assert len(page3["items"]) == 1


def test_search_matches_name_and_description(client, startups):
    by_name = client.get("/startups", params={"q": "alpha"}).json()
    assert [s["name"] for s in by_name["items"]] == ["Alpha Pay"]
    by_desc = client.get("/startups", params={"q": "machine learning"}).json()
    assert [s["name"] for s in by_desc["items"]] == ["Delta AI"]


def test_filter_by_multiple_sectors(client, startups):
    res = client.get("/startups", params=[("sector", "FinTech"), ("sector", "EdTech")]).json()
    assert res["total"] == 3
    assert {s["sector"] for s in res["items"]} == {"FinTech", "EdTech"}


def test_filter_by_location_and_year(client, startups):
    assert client.get("/startups", params={"location": "hyderabad"}).json()["total"] == 2
    assert client.get("/startups", params={"founded_year": 2022}).json()["total"] == 1


def test_filter_featured(client, db_session, startups):
    startups[1].featured = True
    db_session.commit()
    res = client.get("/startups", params={"featured": True}).json()
    assert [s["name"] for s in res["items"]] == ["Beta Learn"]
    assert client.get("/startups", params={"featured": False}).json()["total"] == 4


def test_filter_by_funding_range(client, startups):
    res = client.get("/startups", params={"min_raised": 10_000_000, "max_raised": 20_000_000}).json()
    assert {s["name"] for s in res["items"]} == {"Alpha Pay", "Beta Learn", "Epsilon Pay Labs"}


def test_sorting_options(client, startups):
    high = client.get("/startups", params={"sort_by": "funding-high"}).json()["items"]
    assert high[0]["name"] == "Delta AI"
    newest = client.get("/startups", params={"sort_by": "newest"}).json()["items"]
    assert newest[0]["name"] == "Gamma Health"
    names = client.get("/startups", params={"sort_by": "name-asc"}).json()["items"]
    assert names[0]["name"] == "Alpha Pay"


def test_invalid_sort_rejected(client, startups):
    assert client.get("/startups", params={"sort_by": "random"}).status_code == 422


def test_get_startup_and_404(client, startups):
    ok = client.get(f"/startups/{startups[0].id}")
    assert ok.status_code == 200
    assert ok.json()["name"] == "Alpha Pay"
    assert client.get("/startups/9999").status_code == 404


def test_sectors_endpoint(client):
    sectors = client.get("/startups/sectors").json()
    assert len(sectors) == 12
    assert "FinTech" in sectors


NEW_STARTUP = {
    "name": "Zeta Foods",
    "sector": "Food & Beverage",
    "description": "Fresh packaged meals for urban professionals.",
    "location": "Chennai",
    "founded_year": 2023,
    "goal": 25_000_000,
    "team": [{"name": "Ravi Kumar", "role": "CEO"}],
}


def test_investor_cannot_create_startup(client, investor_headers):
    assert client.post("/startups", json=NEW_STARTUP, headers=investor_headers).status_code == 403
    assert client.post("/startups", json=NEW_STARTUP).status_code == 401


def test_startup_user_creates_and_updates_own(client, startup_headers):
    created = client.post("/startups", json=NEW_STARTUP, headers=startup_headers)
    assert created.status_code == 201
    body = created.json()
    assert body["raised"] == 0
    assert body["team"][0]["name"] == "Ravi Kumar"
    updated = client.put(f"/startups/{body['id']}", json={"location": "Pune"}, headers=startup_headers)
    assert updated.status_code == 200
    assert updated.json()["location"] == "Pune"


def test_invalid_sector_rejected(client, startup_headers):
    bad = {**NEW_STARTUP, "sector": "Space Mining"}
    assert client.post("/startups", json=bad, headers=startup_headers).status_code == 422


def test_other_startup_user_cannot_edit_or_delete(client, startup_headers):
    from .conftest import signup

    sid = client.post("/startups", json=NEW_STARTUP, headers=startup_headers).json()["id"]
    other = signup(client, "other@test.com", "startup")
    assert client.put(f"/startups/{sid}", json={"location": "Goa"}, headers=other).status_code == 403
    assert client.delete(f"/startups/{sid}", headers=other).status_code == 403


def test_admin_can_delete(client, startup_headers, admin_headers):
    sid = client.post("/startups", json=NEW_STARTUP, headers=startup_headers).json()["id"]
    assert client.delete(f"/startups/{sid}", headers=admin_headers).status_code == 204
    assert client.get(f"/startups/{sid}").status_code == 404
