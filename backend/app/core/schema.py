# create / ensure schema in Weaviate (v4 style)
def ensure_schema(client):
    """
    Ensure a 'DocChunk' collection exists using weaviate v4 API.
    """
    # Check if the collection exists
    try:
        client.collections.get("DocChunk")
        # Collection exists, no need to create it
        return
    except Exception:
        # Collection doesn't exist, create it
        client.collections.create(
            name="DocChunk",
            properties=[
                {
                    "name": "text",
                    "data_type": ["text"],
                    "description": "The text content of the document chunk",
                    "indexing": True,
                },
                {
                    "name": "title",
                    "data_type": ["text"],
                    "description": "The title of the document",
                    "indexing": True,
                },
                {
                    "name": "source_id",
                    "data_type": ["text"],
                    "description": "An identifier for the source document",
                    "indexing": True,
                },
                {
                    "name": "url",
                    "data_type": ["text"],
                    "description": "URL associated with the document",
                    "indexing": True,
                },
                {
                    "name": "page",
                    "data_type": ["int"],
                    "description": "Page number for PDFs",
                    "indexing": True,
                },
                {
                    "name": "subject",
                    "data_type": ["text"],
                    "description": "Subject category of the document",
                    "indexing": True,
                },
            ],
            vectorizer_config={
                "vectorizer": "none"  # We will provide our own vectors
            },
        )
