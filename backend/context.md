# Backend Context (Tool-Friendly)

## Stack
- FastAPI, Uvicorn
- Weaviate (v4 client)
- OpenAI (chat + embeddings)
- sentence-transformers CrossEncoder (rerank)
- LangChain/LangGraph (light wrapper)
- pypdf, python-multipart, python-dotenv

## Structure
```
backend/
  requirements.txt
  Dockerfile
  app/
    main.py
    routes/
      health.py   # GET /health/
      chat.py     # POST /chat/
      pdfs.py     # /pdfs upload/ingest
    core/
      ingest.py
      retriever.py
      reranker.py
      llm_client.py
      langgraph_agent.py
      schema.py
      weaviate_client.py
    models/
      chat_request.py
      chat_response.py
    utils/
      pdf_processor.py
```

## Endpoints
- GET /health/ -> { status: "ok" }
- POST /chat/ (ChatRequest)
  - req: { message: string, conversation_id?: string, context?: { subject?, topic?, level?, style?, history?: Array<{role,content}> } }
  - res: { answer: string, citations: Array<{ title?, source_id? }> }
- /pdfs/* (file upload + ingest); multipart/form-data with file and optional subject

## RAG Pipeline
1) retriever.retrieve_with_rerank(query, subject?) -> hybrid search in Weaviate, properties: text,title,source_id,page,subject
2) reranker.rerank(query, docs, keep)
3) langgraph_agent.run_agent(question, context?) -> builds prompt, calls llm_client.generate_answer

## Ingestion
- utils.pdf_processor.process_pdf_file(file, source_id?, title?, subject?) -> {source_id,title,subject,text,filename}
- core.ingest.ingest_text(...) -> ensure schema, embed, batch insert into Weaviate

## Weaviate Schema
- Collection: DocChunk
- Props: text, title, source_id, url, page, subject
- Vectorizer: none (vectors provided)

## Env Vars
- OPENAI_API_KEY (required)
- WEAVIATE_URL (default http://localhost:8080)
- WEAVIATE_API_KEY (optional)
- EMBED_MODEL (default text-embedding-3-small)
- GEN_MODEL (default gpt-4o)

## Run
- pip install -r backend/requirements.txt
- uvicorn app.main:app --reload --app-dir backend/app --port 8000

## Docker Compose
- weaviate: 8080
- backend: 8000
- frontend: 3000

## Notes
- CrossEncoder downloads on first use
- Subject filter supported in retrieval
- Ensure .env configured for keys/URLs
