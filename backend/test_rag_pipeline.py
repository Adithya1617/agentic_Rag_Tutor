"""
End-to-end test script for the RAG pipeline
"""
import sys
import os
from dotenv import load_dotenv

# Load environment variables from the .env file in the project root
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

# Verify if the API key is loaded properly
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("WARNING: OPENAI_API_KEY environment variable is not set!")
else:
    print("✓ OPENAI_API_KEY is loaded")

# Add the parent directory to sys.path to import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

# Import modules
try:
    print("Importing modules...")
    from app.core.weaviate_client import get_client
    from app.core.schema import ensure_schema
    from app.core.ingest_test_data import ingest_sample_data
    from app.core.langgraph_agent import run_agent
    print("✓ Modules imported successfully")
except Exception as e:
    print(f"Error importing modules: {str(e)}")
    sys.exit(1)

def test_rag_pipeline():
    """
    Test the full RAG pipeline from ingestion to query
    """
    try:
        print("1. Setting up Weaviate schema...")
        try:
            client = get_client()
            print(f"✓ Connected to Weaviate at {os.getenv('WEAVIATE_URL', 'unknown URL')}")
        except Exception as e:
            print(f"Error connecting to Weaviate: {str(e)}")
            print("⚠️ Make sure Weaviate is running (e.g., via docker-compose)")
            return False
            
        try:
            ensure_schema(client)
            print("✓ Schema ensured")
        except Exception as e:
            print(f"Error ensuring schema: {str(e)}")
            return False
        
        print("2. Ingesting sample data...")
        try:
            ingest_sample_data()
            print("✓ Sample data ingested")
        except Exception as e:
            print(f"Error ingesting sample data: {str(e)}")
            return False
        
        print("3. Testing query...")
        question = "What are large language models?"
        print(f"Question: {question}")
        
        try:
            answer, citations = run_agent(question)
            print(f"\nAnswer: {answer}")
            print("\nCitations:")
            for citation in citations:
                print(f"- {citation.get('title')} ({citation.get('source_id')})")
            return True
        except Exception as e:
            print(f"Error running query: {str(e)}")
            return False
        
    except Exception as e:
        print(f"Unexpected error: {str(e)}")
        return False

if __name__ == "__main__":
    success = test_rag_pipeline()
    if success:
        print("\n✅ RAG pipeline test completed successfully!")
    else:
        print("\n❌ RAG pipeline test failed!")
