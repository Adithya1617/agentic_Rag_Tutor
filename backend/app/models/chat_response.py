from pydantic import BaseModel
from typing import List, Dict

class ChatResponse(BaseModel):
    answer: str
    citations: List[Dict] = []
