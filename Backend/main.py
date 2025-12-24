import io
from typing import List, Dict, Any, Literal, Optional
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel

# Internal Imports - Matching the optimized function names
from rag_pipeline import process_pdf_file, run_rag_query, summarize_pdf
from astra_db import fetch_pdf_bytes

app = FastAPI(
    title="Dokumate AI Backend API",
    version="1.0",
    description="Production-grade API for PDF RAG, Summarization, and Preview.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)


class UploadResponse(BaseModel):
    pdf_id: str
    filename: str
    user_id: str
    message: str

class QueryRequest(BaseModel):
    pdf_id: str
    question: str

class QueryResponse(BaseModel):
    answer: str
    sources: List[Dict[str, Any]]

class SummaryResponse(BaseModel):
    pdf_id: str
    summary_type: str
    summary: str


@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/upload-pdf", response_model=UploadResponse)
async def upload_pdf(
    file: UploadFile = File(...),
    user_id: str = Form("guest"),
):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    try:
        content = await file.read()
        # Ingests into Vector Store and Document Store
        pdf_id = process_pdf_file(content, file.filename, user_id)

        return UploadResponse(
            pdf_id=pdf_id,
            filename=file.filename,
            user_id=user_id,
            message="Success",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/query", response_model=QueryResponse)
async def query_pdf(payload: QueryRequest):
    try:
        # Strict RAG query against the uploaded PDF
        result = run_rag_query(payload.pdf_id, payload.question)
        return QueryResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/summary/{pdf_id}", response_model=SummaryResponse)
async def get_summary(pdf_id: str, summary_type: str = "Short"):
    """
    Handles the 3 buttons: Short, Medium, Detailed.
    The query parameter 'summary_type' maps to your frontend buttons.
    """
    try:
        summary_text = summarize_pdf(pdf_id, summary_type)
        return SummaryResponse(
            pdf_id=pdf_id,
            summary_type=summary_type,
            summary=summary_text
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/pdf/{pdf_id}")
async def get_pdf_preview(pdf_id: str):
    pdf_bytes = fetch_pdf_bytes(pdf_id)
    if not pdf_bytes:
        raise HTTPException(status_code=404, detail="PDF not found")

    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'inline; filename="{pdf_id}.pdf"',
            "Accept-Ranges": "bytes",
            "Content-Length": str(len(pdf_bytes)),
            "Access-Control-Expose-Headers": "Content-Length,Accept-Ranges",
        },
    )
