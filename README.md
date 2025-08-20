
# 🧠 AI-Powered Intelligent Tutoring System

This repository contains the source code for an AI-Powered Intelligent Tutoring System. The application leverages Retrieval-Augmented Generation (RAG) and agentic AI to provide a personalized and interactive learning experience. It allows users to upload their own educational materials (PDFs), select subjects, and engage in a contextual conversation with an AI tutor.

## ✨ Features

- **Agentic RAG Architecture**: Provides accurate, context-aware answers based on provided educational materials.
- **Personalized Tutoring**: Adapts to user queries with a conversational AI tutor.
- **Multi-Subject Support**: Easily categorizes and retrieves information from different subjects like Mathematics, Science, and Literature.
- **Dynamic Content Ingestion**: Users can upload their own PDF textbooks, which are automatically processed and integrated into the knowledge base.
- **Modern Tech Stack**: Built with FastAPI for the backend and Next.js/React for a responsive frontend.
- **Containerized & Local Setup**: Includes simple instructions for running the entire stack with Docker or for local development.

## 🛠️ Tech Stack

| Category      | Technology                                                                                             |
|---------------|--------------------------------------------------------------------------------------------------------|
| **Backend**   | [Python 3.11](https://www.python.org/), [FastAPI](https://fastapi.tiangolo.com/), [Uvicorn](https://www.uvicorn.org/), [LangChain](https://www.langchain.com/), [LangGraph](https://langchain-ai.github.io/langgraph/) |
| **Frontend**  | [Next.js 14](https://nextjs.org/), [React 18](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/), [TailwindCSS](https://tailwindcss.com/) |
| **Database**  | [Weaviate](https://weaviate.io/) (Vector Database)                                                     |
| **AI & ML**   | [OpenAI API](https://platform.openai.com/) (for embeddings), [Sentence-Transformers](https://www.sbert.net/) (for reranking) |
| **Tooling**   | [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/), [NPM](https://www.npmjs.com/), [Pip](https://pip.pypa.io/en/stable/) |

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop/) and [Docker Compose](https://docs.docker.com/compose/install/)
- [Node.js](https://nodejs.org/en/) (v18 or later)
- [Python](https://www.python.org/downloads/) (v3.11 or later)
- An **OpenAI API Key**.

### Environment Setup

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd agentic-rag
    ```

2.  **Create a backend environment file:**
    Navigate to the `backend` directory and create a file named `.env`. Add your OpenAI API key to this file:
    ```
    # backend/.env
    OPENAI_API_KEY=your_openai_api_key_here
    ```

## 🏃‍♂️ Running the Application

You can run the application using Docker (recommended for ease of use) or by setting up local development environments for the frontend and backend.

### Option 1: Docker Compose (Recommended)

This is the simplest way to run the entire application stack.

1.  **Build and Start All Services:**
    From the root directory of the project, run:
    ```sh
    docker compose up --build
    ```
    This command will build the images for the frontend and backend, and start the Weaviate, backend, and frontend containers.

2.  **Access the Application:**
    -   **Frontend**: [http://localhost:3000](http://localhost:3000)
    -   **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
    -   **Weaviate Console**: [http://localhost:8080](http://localhost:8080)

### Option 2: Local Development

This method gives you more control over each component and is ideal for active development.

1.  **Start Weaviate with Docker:**
    Weaviate is the only component we'll run in Docker. Use the provided `docker-compose.weaviate.yml` file.
    ```sh
    docker compose -f docker-compose.weaviate.yml up
    ```
    *Keep this terminal running.*

2.  **Run the Backend Server:**
    -   Open a **new terminal**.
    -   Navigate to the backend directory: `cd backend`
    -   Create and activate a virtual environment:
        ```sh
        python -m venv venv
        source venv/bin/activate  # On Windows, use: .\venv\Scripts\activate
        ```
    -   Install dependencies: `pip install -r requirements.txt`
    -   Start the server: `uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload`
    *Keep this terminal running.*

3.  **Run the Frontend Application:**
    -   Open a **third terminal**.
    -   Navigate to the frontend directory: `cd frontend`
    -   Install dependencies: `npm install`
    -   Start the development server: `npm run dev`
    *Keep this terminal running.*

## 📚 Data Ingestion

Before you can chat with the tutor, you need to load educational content into the Weaviate vector database.

1.  **Ensure Weaviate is running** (using either Option 1 or 2 from above).
2.  **Set Environment Variables for Local Development:**
    If you are running the backend locally, make sure your terminal has the required environment variables set.
    ```sh
    # In your backend terminal
    export WEAVIATE_URL=http://localhost:8080
    export OPENAI_API_KEY=your_openai_api_key_here
    ```
3.  **Run the Ingestion Script:**
    In the backend terminal (with the virtual environment activated), run:
    ```sh
    python ingest_educational_content.py
    ```
    This will process the sample documents in `backend/documents` and load them into Weaviate.

4.  **Upload Your Own PDFs:**
    You can also upload your own PDF files directly through the web interface. The backend will process them in the same way.

## 📂 Project Structure

```
agentic-rag/
├── backend/
│   ├── app/
│   │   ├── core/         # Core logic (RAG agent, ingestion, Weaviate client)
│   │   ├── models/       # Pydantic data models
│   │   ├── routes/       # API endpoints (chat, PDF upload)
│   │   └── main.py       # FastAPI application entrypoint
│   ├── documents/        # Sample documents for ingestion
│   ├── Dockerfile        # Backend Docker configuration
│   └── requirements.txt  # Python dependencies
│
├── frontend/
│   ├── components/       # React components
│   │   └── tutoring/     # Tutoring-specific components
│   ├── src/app/          # Next.js app router pages
│   ├── Dockerfile        # Frontend Docker configuration
│   └── package.json      # Node.js dependencies
│
├── docker-compose.yml              # Main Docker Compose file for all services
├── docker-compose.weaviate.yml     # Docker Compose for running only Weaviate
└── README.md                       # You are here!
```

## 🤔 Troubleshooting

-   **`getaddrinfo failed` error when running locally:**
    This happens when the backend can't find Weaviate. Make sure you have set the `WEAVIATE_URL` environment variable correctly for your local terminal session: `export WEAVIATE_URL=http://localhost:8080`.

-   **OpenAI `insufficient_quota` error (429):**
    This means your OpenAI account has run out of credits or hit a rate limit. Check your [OpenAI billing page](https://platform.openai.com/account/billing) to ensure you have available funds.

-   **Docker build fails on Windows:**
    If you see an `EOF` or `Bus error`, it's likely due to insufficient resources allocated to Docker Desktop. Open Docker Desktop settings, go to **Resources**, and increase the allocated **Memory** (8GB+ recommended) and **Swap**.
