import pytest
import httpx
import asyncio
from src.main import app
from fastapi.testclient import TestClient

client = TestClient(app)

def test_health_endpoint():
    """Test agent health endpoint"""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_research_endpoint():
    """Test basic research endpoint"""
    response = client.post("/research", json={
        "question": "Is HDFC Bank undervalued vs peers in last 2 quarters?"
    })
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert "sources" in data
    assert len(data["sources"]) > 0
    assert "HDFC Bank appears to be undervalued" in data["answer"]

def test_research_endpoint_generic():
    """Test research endpoint with generic question"""
    response = client.post("/research", json={
        "question": "What is the market outlook?"
    })
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert "sources" in data

def test_stream_endpoint():
    """Test streaming research endpoint"""
    response = client.post("/research/stream", json={
        "question": "Test streaming question"
    })
    assert response.status_code == 200
    assert response.headers["content-type"] == "text/event-stream; charset=utf-8"

if __name__ == "__main__":
    pytest.main([__file__])
