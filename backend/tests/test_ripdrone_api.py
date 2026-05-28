"""
RipDrone Backend API Tests
Tests all the /api endpoints: root, contact, waitlist, investor, leads, chat, chat history
"""
import os
import uuid
import time
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    # fallback to reading frontend/.env
    try:
        with open('/app/frontend/.env') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
                    break
    except Exception:
        pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Health --------
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{API}/", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "RipDrone" in data["message"]


# -------- Lead form endpoints --------
class TestWaitlist:
    def test_waitlist_create_and_persist(self, session):
        payload = {
            "name": "TEST_WL_User",
            "email": f"TEST_wl_{uuid.uuid4().hex[:8]}@example.com",
            "interest": "consumer",
        }
        r = session.post(f"{API}/waitlist", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "ok"
        assert "id" in data and len(data["id"]) > 0

        # Verify via /api/leads
        r2 = session.get(f"{API}/leads", params={"lead_type": "waitlist", "limit": 200}, timeout=20)
        assert r2.status_code == 200
        leads = r2.json()
        ids = [l.get("id") for l in leads]
        assert data["id"] in ids
        # find lead
        match = next(l for l in leads if l.get("id") == data["id"])
        assert match["type"] == "waitlist"
        assert match["email"] == payload["email"]
        assert match["interest"] == "consumer"
        assert "created_at" in match
        assert "_id" not in match  # ensure mongo _id excluded

    def test_waitlist_validation_missing_email(self, session):
        r = session.post(f"{API}/waitlist", json={"name": "x"}, timeout=20)
        assert r.status_code in (400, 422)

    def test_waitlist_validation_bad_email(self, session):
        r = session.post(f"{API}/waitlist", json={"name": "x", "email": "not-an-email"}, timeout=20)
        assert r.status_code in (400, 422)


class TestInvestor:
    def test_investor_create_and_persist(self, session):
        payload = {
            "name": "TEST_INV_User",
            "email": f"TEST_inv_{uuid.uuid4().hex[:8]}@example.com",
            "company": "TEST Capital",
            "role": "Partner",
            "check_size": "$250k",
            "message": "Interested in seed",
        }
        r = session.post(f"{API}/investor", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "ok"
        assert "id" in data

        r2 = session.get(f"{API}/leads", params={"lead_type": "investor", "limit": 200}, timeout=20)
        assert r2.status_code == 200
        leads = r2.json()
        match = next((l for l in leads if l.get("id") == data["id"]), None)
        assert match is not None
        assert match["type"] == "investor"
        assert match["company"] == "TEST Capital"
        assert match["check_size"] == "$250k"

    def test_investor_validation_missing_required(self, session):
        r = session.post(f"{API}/investor", json={"company": "x"}, timeout=20)
        assert r.status_code in (400, 422)


class TestContact:
    def test_contact_create_and_persist(self, session):
        payload = {
            "name": "TEST_CT_User",
            "email": f"TEST_ct_{uuid.uuid4().hex[:8]}@example.com",
            "subject": "Pricing Inquiry",
            "org_type": "Hotel",
            "message": "Tell me more",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "ok"
        assert "id" in data

        r2 = session.get(f"{API}/leads", params={"lead_type": "contact", "limit": 200}, timeout=20)
        assert r2.status_code == 200
        leads = r2.json()
        match = next((l for l in leads if l.get("id") == data["id"]), None)
        assert match is not None
        assert match["type"] == "contact"
        assert match["org_type"] == "Hotel"
        assert match["subject"] == "Pricing Inquiry"

    def test_contact_validation_bad_email(self, session):
        r = session.post(f"{API}/contact", json={"name": "x", "email": "bad"}, timeout=20)
        assert r.status_code in (400, 422)


# -------- Leads listing/filter --------
class TestLeads:
    def test_leads_filter_by_type(self, session):
        for t in ("waitlist", "investor", "contact"):
            r = session.get(f"{API}/leads", params={"lead_type": t, "limit": 50}, timeout=20)
            assert r.status_code == 200
            data = r.json()
            assert isinstance(data, list)
            for d in data:
                assert d.get("type") == t
                assert "_id" not in d

    def test_leads_all(self, session):
        r = session.get(f"{API}/leads", params={"limit": 10}, timeout=20)
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# -------- Chat (Claude Sonnet 4.5 via emergentintegrations) --------
class TestChat:
    def test_chat_send_and_history(self, session):
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        payload = {"session_id": session_id, "message": "What is RipDrone in one sentence?"}
        r = session.post(f"{API}/chat", json=payload, timeout=90)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "reply" in data
        assert isinstance(data["reply"], str)
        assert len(data["reply"]) > 0

        # small delay for persistence
        time.sleep(1)

        r2 = session.get(f"{API}/chat/{session_id}", timeout=20)
        assert r2.status_code == 200
        msgs = r2.json()
        assert isinstance(msgs, list)
        assert len(msgs) >= 2
        roles = [m.get("role") for m in msgs]
        assert "user" in roles
        assert "assistant" in roles
        for m in msgs:
            assert "_id" not in m
            assert m.get("session_id") == session_id

    def test_chat_empty_history_unknown_session(self, session):
        r = session.get(f"{API}/chat/TEST_nonexistent_{uuid.uuid4().hex[:6]}", timeout=20)
        assert r.status_code == 200
        assert r.json() == []
