from fastapi.testclient import TestClient
from app.main import app
from app.models.chat_request import ChatRequest

client = TestClient(app)

def test_chat_endpoint():
    """
    Test the chat endpoint with a simple query
    Note: This test assumes Weaviate is running and has data indexed
    """
    request = ChatRequest(message="What is artificial intelligence?")
    response = client.post("/chat/", json=request.dict())
    
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert isinstance(data["answer"], str)
    assert len(data["answer"]) > 0
    assert "citations" in data
