"""
Simplified run_agent wrapper. Replace with full LangGraph orchestration.
"""
from .retriever import retrieve_with_rerank
from .llm_client import generate_answer
from typing import Dict, List, Optional, Any

def run_agent(question: str, context: Optional[Dict[str, Any]] = None):
    # 1) quick planner (omitted)
    # 2) retrieval + rerank
    docs = retrieve_with_rerank(question)
    
    # 3) pack context
    ctx = "\n\n---\n\n".join([f"[{d.get('title')}]\n{d['text']}" for d in docs])
    
    # 4) prepare prompt based on context
    if context and (context.get('subject') or context.get('topic')):
        # This is a tutoring request
        subject = context.get('subject', 'general knowledge')
        topic = context.get('topic', 'general topic')
        level = context.get('level', 'intermediate')
        style = context.get('style', 'balanced')
        
        # Format the chat history if available
        chat_history = ""
        if context.get('history') and len(context.get('history', [])) > 0:
            history = context.get('history', [])
            chat_history = "\n".join([
                f"{msg.get('role', 'user')}: {msg.get('content', '')}" 
                for msg in history if msg.get('role') != 'system'
            ])
        
        system_prompt = f"""You are an intelligent tutoring system specialized in {subject}, specifically on {topic}.
You adapt your teaching to the student's {level} level and {style} learning style.
As a tutor, you should:
1. Provide personalized explanations based on the student's level
2. Use examples and analogies appropriate for their learning style
3. Ask follow-up questions to check understanding
4. Suggest next steps for learning
5. Be encouraging and supportive

Reference the following documents to provide accurate information:
<docs>
{ctx}
</docs>

Previous conversation (if any):
{chat_history}
"""
        prompt = f"{system_prompt}\n\nStudent: {question}\nTutor:"
    else:
        # Regular RAG query
        prompt = f"<docs>\n{ctx}\n</docs>\n\nUser: {question}\nAnswer concisely with citations."
    
    # 5) call LLM to synthesize
    answer = generate_answer(prompt)
    citations = [{"title": d.get("title"), "source_id": d.get("source_id")} for d in docs]
    return answer, citations
