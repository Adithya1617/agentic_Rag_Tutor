from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import chat, health, pdfs
import uvicorn
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="Agentic RAG API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://frontend:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    ],  # Frontend URLs (Next.js/Vite)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# include routers
app.include_router(health.router, prefix="/health")
app.include_router(chat.router, prefix="/chat")
app.include_router(pdfs.router, prefix="/pdfs")

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)