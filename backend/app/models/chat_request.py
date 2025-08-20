from pydantic import BaseModel
from typing import Optional, Dict, List, Any

class ChatContext(BaseModel):
    subject: Optional[str] = None
    topic: Optional[str] = None
    level: Optional[str] = None
    style: Optional[str] = None
    history: Optional[List[Dict[str, str]]] = None

class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None
    context: Optional[ChatContext] = None
