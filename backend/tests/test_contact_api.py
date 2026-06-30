"""Backend API tests for La Fournée du Village contact form."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://pain-frais-5.preview.emergentagent.com").rstrip("/")
# Fallback: read from frontend/.env when env not present (test runs locally)
if not BASE_URL or "preview" not in BASE_URL:
    try:
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL"):
                    BASE_URL = line.split("=", 1)[1].strip().strip('"').rstrip("/")
                    break
    except Exception:
        pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Root health ---
def test_root_endpoint(session):
    r = session.get(f"{API}/", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Fournée" in data["message"] or "Fourn" in data["message"]


# --- POST /api/contact: success ---
def test_create_contact_success(session):
    unique = f"TEST_{uuid.uuid4().hex[:8]}"
    payload = {
        "name": f"TEST_{unique}",
        "email": f"test_{unique}@example.com",
        "phone": "0647984016",
        "message": f"Bonjour, ceci est un message de test {unique}.",
    }
    r = session.post(f"{API}/contact", json=payload, timeout=20)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data.get("status") == "success"
    assert "message" in data
    # email_sent expected False (no Resend key)
    assert data.get("email_sent") is False

    # Verify GET returns the message
    g = session.get(f"{API}/contact", timeout=15)
    assert g.status_code == 200
    messages = g.json()
    assert isinstance(messages, list)
    found = next((m for m in messages if m.get("email") == payload["email"]), None)
    assert found is not None, "Posted message not found in GET /api/contact"
    assert found["name"] == payload["name"]
    assert found["message"] == payload["message"]
    assert found["phone"] == payload["phone"]
    assert "id" in found
    assert "created_at" in found
    assert found.get("email_sent") is False


# --- POST /api/contact: validation - missing fields ---
def test_create_contact_missing_fields(session):
    r = session.post(f"{API}/contact", json={"name": "x"}, timeout=15)
    assert r.status_code == 422


# --- POST /api/contact: invalid email ---
def test_create_contact_invalid_email(session):
    payload = {"name": "Test", "email": "not-an-email", "message": "Hello"}
    r = session.post(f"{API}/contact", json=payload, timeout=15)
    assert r.status_code == 422


# --- GET /api/contact: list returns no _id field ---
def test_list_contacts_no_objectid(session):
    r = session.get(f"{API}/contact", timeout=15)
    assert r.status_code == 200
    docs = r.json()
    assert isinstance(docs, list)
    for d in docs[:5]:
        assert "_id" not in d, "Mongo _id leaked in response"
        assert {"id", "name", "email", "message", "created_at"}.issubset(d.keys())


# --- Sorting check (newest first) ---
def test_list_contacts_sorted_desc(session):
    # Insert a fresh one and verify it appears first
    unique = f"TEST_SORT_{uuid.uuid4().hex[:6]}"
    payload = {
        "name": unique,
        "email": f"{unique}@example.com".lower(),
        "message": "sort check",
    }
    p = session.post(f"{API}/contact", json=payload, timeout=15)
    assert p.status_code == 200
    g = session.get(f"{API}/contact", timeout=15)
    assert g.status_code == 200
    docs = g.json()
    assert len(docs) >= 1
    assert docs[0]["email"] == payload["email"], "Latest contact should be first (sorted desc by created_at)"
