VALID_PAYLOAD = {
    "name": "Jonathan Vizuet",
    "email": "jvizuetr@gmail.com",
    "message": "Me interesa aprender sobre IA aplicada al desarrollo.",
}

def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_create_registration(client):
    response = client.post("/api/v1/registrations", json=VALID_PAYLOAD)
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == VALID_PAYLOAD["name"]
    assert data["email"] == VALID_PAYLOAD["email"]
    assert "id" in data
    assert "registered_at" in data

def test_duplicate_email(client):
    client.post("/api/v1/registrations", json=VALID_PAYLOAD)
    response = client.post("/api/v1/registrations", json=VALID_PAYLOAD)
    assert response.status_code == 409
    assert "correo electrónico" in response.json()["detail"]

def test_invalid_payload_returns_422(client):
    response = client.post("/api/v1/registrations", json={
        "name": "A",
        "email": "not-an-email",
        "message": "Corto",
    })
    assert response.status_code == 422

def test_get_registrations(client):
    client.post("/api/v1/registrations", json=VALID_PAYLOAD)
    response = client.get("/api/v1/registrations")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert len(data["registrations"]) == 1
    assert data["registrations"][0]["email"] == VALID_PAYLOAD["email"]