"""
Script to ingest test data into Weaviate and verify it worked
"""
import os
import sys
import time
import traceback
from dotenv import load_dotenv

# Add the project root to the path so we can import the app modules
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.dirname(current_dir)
sys.path.append(project_root)

# Load environment variables
dotenv_path = os.path.join(project_root, '.env.local')
if os.path.exists(dotenv_path):
    load_dotenv(dotenv_path)
    print("Using .env.local for local development")
else:
    dotenv_path = os.path.join(project_root, '.env')
    load_dotenv(dotenv_path)
    print("Using .env file")

def main():
    print("Environment Variables:")
    print(f"WEAVIATE_URL: {os.getenv('WEAVIATE_URL', 'Not set')}")
    print(f"OPENAI_API_KEY: {'Set' if os.getenv('OPENAI_API_KEY') else 'Not set'}")
    print(f"EMBED_MODEL: {os.getenv('EMBED_MODEL', 'Not set')}")
    print(f"GEN_MODEL: {os.getenv('GEN_MODEL', 'Not set')}")
    print("")
    
    print("Importing modules...")
    try:
        from app.core.weaviate_client import get_client
        from app.core.schema import ensure_schema
        from app.core.ingest_test_data import ingest_sample_data
        print("✅ Modules imported successfully")
    except Exception as e:
        print(f"❌ Failed to import modules: {str(e)}")
        print(traceback.format_exc())
        return
    
    print("\nConnecting to Weaviate...")
    try:
        client = get_client()
        # Test the connection
        meta = client.get_meta()
        print(f"✅ Connected to Weaviate successfully (version: {meta.get('version', 'unknown')})")
    except Exception as e:
        print(f"❌ Failed to connect to Weaviate: {str(e)}")
        print(traceback.format_exc())
        print("Make sure Weaviate is running with 'docker-compose up -d weaviate'")
        print("If using Docker Desktop, check that the container is running.")
        print("If WEAVIATE_URL=http://weaviate:8080, try changing it to http://localhost:8080 for direct access.")
        return
    
    print("\nEnsuring schema exists...")
    try:
        ensure_schema(client)
        print("✅ Schema created/verified successfully")
    except Exception as e:
        print(f"❌ Failed to create schema: {str(e)}")
        print(traceback.format_exc())
        return
    
    print("\nIngesting sample data...")
    try:
        result = ingest_sample_data()
        print(f"✅ {result['message']}")
    except Exception as e:
        print(f"❌ Failed to ingest sample data: {str(e)}")
        print(traceback.format_exc())
        return
    
    print("\nVerifying data in Weaviate...")
    try:
        # Give Weaviate a moment to index
        time.sleep(2)
        
        # Check if we can retrieve the data
        col = client.collections.get("DocChunk")
        result = col.query.bm25(
            query="artificial intelligence",
            limit=5,
            return_properties=["text", "title", "source_id"]
        )
        
        if result.objects:
            print(f"✅ Found {len(result.objects)} documents in Weaviate")
            print("\nSample document:")
            doc = result.objects[0]
            print(f"Title: {doc.properties.get('title')}")
            print(f"Source ID: {doc.properties.get('source_id')}")
            print(f"Text snippet: {doc.properties.get('text')[:150]}...")
        else:
            print("❌ No documents found in Weaviate")
    except Exception as e:
        print(f"❌ Failed to query Weaviate: {str(e)}")
        print(traceback.format_exc())
        return
    
    print("\n🎉 All done! Your RAG system is set up with sample data.")
    print("\nNow you can:")
    print("1. Start your backend with: python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000")
    print("2. Use your frontend at http://localhost:3000 to ask questions about AI")

if __name__ == "__main__":
    main()
