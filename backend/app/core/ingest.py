import os
from typing import Optional, Dict, Any, List
from .llm_client import embed_texts
from .weaviate_client import get_client
from .schema import ensure_schema

def simple_chunks(text, max_words=400, overlap=60):
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = words[i:i+max_words]
        chunks.append(" ".join(chunk))
        i += max_words - overlap
    return chunks

def ingest_text(source_id: str, title: str, text: str, subject: Optional[str] = None, url: str = ""):
    """
    Ingest text content into the vector database
    
    Args:
        source_id: Unique identifier for the document
        title: Title of the document
        text: Text content to ingest
        subject: Optional subject category of the document
        url: Optional URL reference
    """
    client = get_client()
    # ensure schema exists
    ensure_schema(client)
    
    chunks = simple_chunks(text)
    vectors = embed_texts(chunks)
    
    col = client.collections.get("DocChunk")
    with col.batch.dynamic() as batch:
        for i, (ch, vec) in enumerate(zip(chunks, vectors)):
            properties = {
                "text": ch,
                "source_id": source_id,
                "title": title,
                "url": url,
                "page": i + 1  # Use index as a page number
            }
            
            # Add subject if provided
            if subject:
                properties["subject"] = subject
                
            batch.add_object(properties=properties, vector=vec)
            
def ingest_pdf(pdf_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Ingest a processed PDF document into the vector database
    
    Args:
        pdf_data: Dictionary containing processed PDF information
        
    Returns:
        Dictionary with ingestion status and document info
    """
    try:
        source_id = pdf_data["source_id"]
        title = pdf_data["title"]
        text = pdf_data["text"]
        subject = pdf_data.get("subject")
        
        ingest_text(source_id=source_id, title=title, text=text, subject=subject)
        
        return {
            "status": "success",
            "message": f"Successfully ingested PDF: {pdf_data['filename']}",
            "document_info": {
                "source_id": source_id,
                "title": title,
                "subject": subject
            }
        }
    except Exception as e:
        return {
            "status": "error",
            "message": f"Failed to ingest PDF: {str(e)}",
            "document_info": {
                "filename": pdf_data.get("filename", "Unknown")
            }
        }
