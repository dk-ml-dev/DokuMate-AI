# DokuMate-AI

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-blue)
![Vector DB](https://img.shields.io/badge/VectorDB-AstraDB-purple)
![LLM](https://img.shields.io/badge/LLM-Ollama-black)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

Full-stack Retrieval-Augmented Generation (RAG) system for semantic document search and grounded conversational Q&A.

Built with FastAPI, AstraDB vector storage, Ollama (local embeddings + LLM), and a React frontend.

---

## Overview

DokuMate-AI replaces traditional keyword search with semantic retrieval and context-grounded LLM responses.

The system:

- Converts documents into embeddings  
- Stores vectors persistently in AstraDB  
- Performs similarity search at query time  
- Injects retrieved context into an LLM  
- Returns grounded, explainable responses  

Designed to reflect production-oriented AI system engineering.

---

## Architecture

### High-Level Flow

```
React UI
    ↓
FastAPI Backend
    ↓
Text Processing → Ollama Embeddings
    ↓
AstraDB Vector Search
    ↓
Ollama LLM Response
```

### Detailed Flow

```
User Question
      ↓
Generate Query Embedding
      ↓
AstraDB Similarity Search
      ↓
Retrieve Top-K Chunks
      ↓
Inject Context into Prompt
      ↓
Generate Grounded Response
```

---

## Backend Structure

```
Backend/
│
├── utils/              # Text parsing & chunking
├── .env.example        # Environment template
├── astra_db.py         # AstraDB vector operations
├── config.py           # Configuration management
├── main.py             # FastAPI entrypoint
├── rag_pipeline.py     # Core RAG logic
├── requirements.txt
```

### Responsibilities

- **main.py** — API routes & request orchestration  
- **rag_pipeline.py** — Retrieval + generation logic  
- **astra_db.py** — Vector insertion & search  
- **utils/** — Preprocessing & chunking  
- **config.py** — Environment configuration  

---

## Installation

### Backend Setup

```bash
git clone https://github.com/dk-ml-dev/DokuMate-AI.git
cd DokuMate-AI/Backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Update `.env`:

```
ASTRA_DB_API_ENDPOINT=
ASTRA_DB_APPLICATION_TOKEN=
ASTRA_DB_KEYSPACE=

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_EMBED_MODEL=nomic-embed-text
OLLAMA_LLM_MODEL=llama3
```

Run Ollama:

```bash
ollama serve
ollama pull nomic-embed-text
ollama pull llama3
```

Start backend:

```bash
uvicorn main:app --reload
```

API docs:

```
http://localhost:8000/docs
```

---

## Frontend Setup

```bash
cd dokumate-frontend
npm install
npm run dev
```

Runs at:

```
http://localhost:5173
```

---

## API Endpoints

**POST /upload**  
Indexes a document into AstraDB.

**POST /query**

```json
{
  "question": "Explain the system architecture."
}
```

Response:

```json
{
  "answer": "...",
  "sources": [...]
}
```

---

## Screenshots

<p align="center">
  <img src="assets/landingpage.png" alt="DokuMate-AI Interface" width="950"/>
</p>

Clean conversational UI with grounded AI responses and document upload support.

---

## Engineering Highlights

- Persistent vector storage (AstraDB)  
- Local-first embeddings & inference (Ollama)  
- Modular RAG pipeline  
- Async FastAPI backend  
- Environment-driven configuration  

---

## Roadmap

- JWT authentication  
- Streaming responses  
- Multi-user document isolation  
- Dockerized deployment  
- CI/CD integration  

---

## License

MIT License

Maintained by dk-ml-dev
