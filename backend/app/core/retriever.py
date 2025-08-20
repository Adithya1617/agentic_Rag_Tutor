from .weaviate_client import get_client
from .reranker import rerank
from .llm_client import embed_texts
from typing import List, Dict, Any, Optional

def retrieve_with_rerank(query, k_initial=15, keep=5, subject: Optional[str] = None):
    client = get_client()
    col = client.collections.get("DocChunk")
    
    # Generate embedding for the query
    vec = embed_texts([query])[0] if query else None
    
    # Prepare filters
    filters = None
    if subject:
        filters = {
            "path": ["subject"],
            "operator": "Equal",
            "valueText": subject
        }
    
    # Use hybrid search (keyword + vector)
    res = col.query.hybrid(
        query=query, 
        vector=vec, 
        alpha=0.5, 
        limit=k_initial,
        filters=filters,
        return_properties=["text", "title", "source_id", "page", "subject"]
    )
    
    hits = []
    for o in res.objects:
        hits.append({
            "text": o.properties.get("text", ""), 
            "title": o.properties.get("title", ""), 
            "source_id": o.properties.get("source_id", ""),
            "subject": o.properties.get("subject", None),
            "page": o.properties.get("page", 1)
        })
    
    # Rerank the results
    top = rerank(query, hits, keep=keep)
    return top
