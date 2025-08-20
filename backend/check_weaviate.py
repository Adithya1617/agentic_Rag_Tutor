"""
Script to check if Weaviate is accessible
"""
import os
import sys
from dotenv import load_dotenv
import requests
import time

# Load environment variables
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env')
load_dotenv(dotenv_path)

def check_weaviate():
    weaviate_url = os.getenv("WEAVIATE_URL", "http://localhost:8080")
    
    # If using docker-compose, transform weaviate:8080 to localhost:8080 for local testing
    if "weaviate:8080" in weaviate_url:
        test_url = weaviate_url.replace("weaviate:8080", "localhost:8080")
    else:
        test_url = weaviate_url
    
    # Make sure the URL has the schema
    if not test_url.startswith("http"):
        test_url = "http://" + test_url
    
    # Add /v1 to make a valid Weaviate API endpoint
    health_url = f"{test_url}/v1"
    
    print(f"Checking Weaviate at: {test_url}")
    
    try:
        response = requests.get(health_url, timeout=5)
        if response.status_code == 200:
            print("✅ Weaviate is running and accessible!")
            return True
        else:
            print(f"❌ Weaviate responded with status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Connection error: Weaviate is not accessible.")
        print("   Make sure Weaviate is running with 'docker-compose up'")
        return False
    except Exception as e:
        print(f"❌ Error checking Weaviate: {str(e)}")
        return False

if __name__ == "__main__":
    max_retries = 3
    retry_delay = 2  # seconds
    
    for attempt in range(max_retries):
        if check_weaviate():
            sys.exit(0)
        else:
            if attempt < max_retries - 1:
                print(f"Retrying in {retry_delay} seconds... (Attempt {attempt+1}/{max_retries})")
                time.sleep(retry_delay)
    
    sys.exit(1)
