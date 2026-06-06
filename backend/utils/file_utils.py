"""File handling utilities for resume and JD uploads."""

from __future__ import annotations

import re
from io import BytesIO
from typing import Optional

ALLOWED_EXTENSIONS = {".pdf", ".doc", ".docx", ".txt"}


def get_extension(filename: str) -> str:
    idx = filename.rfind(".")
    return filename[idx:].lower() if idx != -1 else ""


def is_allowed_file(filename: str) -> bool:
    return get_extension(filename) in ALLOWED_EXTENSIONS


def parse_name_from_filename(filename: str) -> str:
    """Infer candidate name from resume filename."""
    base = re.sub(r"\.(pdf|docx?|txt)$", "", filename, flags=re.IGNORECASE)
    cleaned = re.sub(r"[-_]?(resume|cv|curriculum[\s_-]?vitae)[-_]?", " ", base, flags=re.IGNORECASE)
    cleaned = re.sub(r"[-_]+", " ", cleaned).strip()
    parts = [p for p in cleaned.split() if p]
    if not parts:
        return "Unknown Candidate"
    return " ".join(p.capitalize() for p in parts)


def clean_text(text: str) -> str:
    """Normalize whitespace and remove noisy characters."""
    if not text:
        return ""
    text = text.replace("\x00", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def read_upload_bytes(content: bytes) -> BytesIO:
    return BytesIO(content)
