import os
from urllib.parse import urlparse
from dotenv import load_dotenv

# Try to load .env file if needed
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), '.env')
load_dotenv(dotenv_path)

# NOTE: weaviate v4 helper. adapt to your deployment (cloud/local)
try:
    import weaviate
except Exception:
    weaviate = None

def get_client():
    """
    Returns a Weaviate client based on WEAVIATE_URL.
    - If WEAVIATE_API_KEY is set, use WCS auth.
    - Otherwise, treat as self-hosted and connect_to_local(host, port).
    """
    url = os.getenv("WEAVIATE_URL", "http://localhost:8080")
    api_key = os.getenv("WEAVIATE_API_KEY")

    if weaviate is None:
        raise RuntimeError("weaviate package not installed")

    parsed = urlparse(url)
    host = parsed.hostname or "localhost"
    port = parsed.port or (443 if parsed.scheme == "https" else 80)

    if api_key:
        # Weaviate Cloud Service
        return weaviate.connect_to_wcs(
            cluster_url=url,
            auth_credentials=weaviate.AuthApiKey(api_key)
        )

    # Self-hosted (e.g., docker compose service 'weaviate')
    return weaviate.connect_to_local(host=host, port=port)
