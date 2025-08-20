import os
from openai import OpenAI
from dotenv import load_dotenv

# Try to load .env file as a fallback if not already loaded
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), '.env')
load_dotenv(dotenv_path)

# Verify the API key is available
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise ValueError("OPENAI_API_KEY environment variable is not set. Please check your .env file.")

# Get model names from environment variables or use defaults
EMBED_MODEL = os.getenv("EMBED_MODEL", "text-embedding-3-small")
GEN_MODEL = os.getenv("GEN_MODEL", "gpt-4o")

# Initialize the OpenAI client
client = OpenAI(api_key=api_key)

def embed_texts(texts: list):
    """
    Return list of embeddings for provided texts using OpenAI.
    """
    if not texts:
        return []
    
    embeddings = []
    for text in texts:
        response = client.embeddings.create(
            model=EMBED_MODEL,
            input=text
        )
        embeddings.append(response.data[0].embedding)
    return embeddings

def generate_answer(prompt: str):
    """
    Return generated text for prompt using OpenAI.
    """
    response = client.chat.completions.create(
        model=GEN_MODEL,
        messages=[
            {"role": "system", "content": "You are a helpful assistant that answers questions based on the provided documents."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.2,
        max_tokens=1000
    )
    return response.choices[0].message.content
