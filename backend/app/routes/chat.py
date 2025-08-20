from fastapi import APIRouter, HTTPException
from app.models.chat_request import ChatRequest
from app.models.chat_response import ChatResponse
from app.core.langgraph_agent import run_agent

router = APIRouter()

@router.post("/", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest):
    try:
        # Extract context if provided
        context = None
        if req.context:
            context = {
                "subject": req.context.subject,
                "topic": req.context.topic,
                "level": req.context.level,
                "style": req.context.style,
                "history": req.context.history
            }
        
        # Run agent with question and context
        answer, citations = run_agent(req.message, context)
        return ChatResponse(answer=answer, citations=citations)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
