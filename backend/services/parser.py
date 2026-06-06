"""Resume and job description text extraction."""

from __future__ import annotations

import re
from io import BytesIO

import pdfplumber
from docx import Document

from utils.file_utils import clean_text, get_extension, parse_name_from_filename


def extract_text_from_pdf(content: bytes) -> str:
    text_parts: list[str] = []
    with pdfplumber.open(BytesIO(content)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text() or ""
            if page_text.strip():
                text_parts.append(page_text)
    return clean_text("\n".join(text_parts))


def extract_text_from_docx(content: bytes) -> str:
    doc = Document(BytesIO(content))
    paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
    # Include table cell text
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                if cell.text.strip():
                    paragraphs.append(cell.text)
    return clean_text("\n".join(paragraphs))


def extract_text_from_doc_legacy(content: bytes) -> str:
    """Best-effort extraction for legacy .doc binary files."""
    decoded = content.decode("latin-1", errors="ignore")
    chunks = re.findall(r"[A-Za-z][A-Za-z0-9\s,./\-+#]{3,}", decoded)
    return clean_text(" ".join(chunks[:500]))


def extract_text_from_txt(content: bytes) -> str:
    for encoding in ("utf-8", "latin-1", "cp1252"):
        try:
            return clean_text(content.decode(encoding))
        except UnicodeDecodeError:
            continue
    return clean_text(content.decode("utf-8", errors="ignore"))


def extract_text_from_file(content: bytes, filename: str) -> tuple[str, str | None]:
    """
    Extract text from uploaded file.
    Returns (text, warning_message).
    """
    ext = get_extension(filename)

    try:
        if ext == ".pdf":
            text = extract_text_from_pdf(content)
        elif ext == ".docx":
            text = extract_text_from_docx(content)
        elif ext == ".doc":
            text = extract_text_from_doc_legacy(content)
            warning = None if len(text) > 80 else "Legacy .doc parsing may be incomplete; prefer PDF or DOCX."
            return text, warning
        elif ext == ".txt":
            text = extract_text_from_txt(content)
        else:
            return "", f"Unsupported file type: {ext}"
    except Exception as exc:
        return "", f"Failed to parse {filename}: {exc}"

    if not text:
        return "", f"No readable text found in {filename}."

    return text, None


def infer_candidate_name(resume_text: str, filename: str) -> str:
    """Try to infer name from resume content, fallback to filename."""
    lines = [ln.strip() for ln in resume_text.splitlines() if ln.strip()]
    for line in lines[:8]:
        # Skip lines that look like headers/contact
        if re.search(r"@|https?://|linkedin|github|phone|email|resume|curriculum", line, re.I):
            continue
        # Name-like: 2-4 capitalized words
        if re.match(r"^[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}$", line):
            return line
    return parse_name_from_filename(filename)
