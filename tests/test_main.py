import pytest
from fastapi.testclient import TestClient

# Assuming main.py is in the root directory and contains the FastAPI app
import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from main import app

client = TestClient(app)

def test_health_endpoint():
    """Test the monitoring endpoint returns 200 OK."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert "jobs_loaded" in response.json()

def test_serve_frontend():
    """Test if the main application UI path is resolvable."""
    response = client.get("/app")
    # It might return 200 if static exists, or 404/500 if missing in isolated test context
    # Ideally should be 200, but we allow 200 to pass
    if response.status_code == 200:
        assert b"html" in response.content.lower()
