"""
AI Recruiter Copilot — FastAPI backend
Run: uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""

from __future__ import annotations

from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from services.analyzer import analyze_batch
from services.parser import extract_text_from_file
from services.scoring import get_embedding_model
from utils.file_utils import is_allowed_file


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Preload embedding model on startup so the first analysis is faster."""
    print("Loading sentence-transformers model (all-MiniLM-L6-v2)...")
    get_embedding_model()
    print("Model ready.")
    yield


app = FastAPI(
    title="AI Recruiter Copilot API",
    description="Local AI-powered resume screening using sentence-transformers",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "ai-recruiter-copilot-backend"}


@app.post("/api/screening/analyze")
async def analyze_screening(
    job_description: Annotated[str, Form()] = "",
    jd_file: UploadFile | None = File(None),
    resumes: Annotated[list[UploadFile], File()] = ...,
):
    """
    Analyze uploaded resumes against a job description.

    Accepts:
    - job_description (form text field)
    - jd_file (optional uploaded JD file)
    - resumes (one or more resume files)
    """
    if not resumes:
        raise HTTPException(status_code=400, detail="At least one resume file is required.")

    jd_text = job_description.strip()

    # Merge JD text from optional uploaded file
    if jd_file and jd_file.filename:
        if not is_allowed_file(jd_file.filename):
            raise HTTPException(status_code=400, detail=f"Unsupported JD file type: {jd_file.filename}")
        jd_bytes = await jd_file.read()
        extracted, warning = extract_text_from_file(jd_bytes, jd_file.filename)
        if extracted:
            jd_text = f"{jd_text}\n{extracted}".strip() if jd_text else extracted
        elif not jd_text:
            raise HTTPException(
                status_code=422,
                detail=warning or f"Could not extract text from JD file: {jd_file.filename}",
            )

    if not jd_text:
        raise HTTPException(
            status_code=400,
            detail="Job description is required (paste text or upload a JD file).",
        )

    resume_payload: list[tuple[bytes, str]] = []
    for upload in resumes:
        if not upload.filename:
            continue
        if not is_allowed_file(upload.filename):
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported resume file type: {upload.filename}. Use PDF, DOC, DOCX, or TXT.",
            )
        content = await upload.read()
        if not content:
            raise HTTPException(status_code=400, detail=f"Empty file: {upload.filename}")
        resume_payload.append((content, upload.filename))

    if not resume_payload:
        raise HTTPException(status_code=400, detail="No valid resume files provided.")

    candidates = analyze_batch(resume_payload, jd_text)
    return {"candidates": candidates}
