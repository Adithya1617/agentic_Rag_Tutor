"""
Script to test the tutoring system functionality
"""
import sys
from pathlib import Path
from dotenv import load_dotenv
import asyncio

# Add the parent directory to sys.path to import app modules
sys.path.append(str(Path(__file__).parent.parent))

# Load environment variables
load_dotenv()

from app.core.langgraph_agent import run_agent
from app.models.chat_request import ChatRequest

async def test_tutoring_system():
    """Test the tutoring system functionality"""
    
    # Create a sample tutoring context
    context = {
        "subject": "mathematics",
        "topic": "algebra",
        "level": "beginner",
        "style": "visual",
        "history": [
            {"role": "system", "content": "You are a math tutor."},
            {"role": "user", "content": "I'm struggling with algebraic equations."},
            {"role": "assistant", "content": "I'll help you understand algebraic equations. Let's start with the basics."}
        ]
    }
    
    # Test question
    question = "Can you explain how to solve a quadratic equation?"
    
    print(f"Testing tutoring system with question: '{question}'")
    print(f"Context: Subject={context['subject']}, Topic={context['topic']}, Level={context['level']}")
    
    # Call the agent
    answer, citations = run_agent(question, context)
    
    print("\nTutor's response:")
    print("=" * 80)
    print(answer)
    print("=" * 80)
    
    print("\nSources cited:")
    for i, citation in enumerate(citations, 1):
        print(f"{i}. {citation.get('title')} (ID: {citation.get('source_id')})")
    
    # Now test with a different subject
    context2 = {
        "subject": "computer science",
        "topic": "programming",
        "level": "intermediate",
        "style": "practical",
        "history": []
    }
    
    question2 = "How do I implement a simple class in Python?"
    
    print(f"\n\nTesting tutoring system with question: '{question2}'")
    print(f"Context: Subject={context2['subject']}, Topic={context2['topic']}, Level={context2['level']}")
    
    # Call the agent
    answer2, citations2 = run_agent(question2, context2)
    
    print("\nTutor's response:")
    print("=" * 80)
    print(answer2)
    print("=" * 80)
    
    print("\nSources cited:")
    for i, citation in enumerate(citations2, 1):
        print(f"{i}. {citation.get('title')} (ID: {citation.get('source_id')})")

if __name__ == "__main__":
    asyncio.run(test_tutoring_system())
