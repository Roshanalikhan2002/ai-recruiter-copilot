"""Semantic and rule-based scoring for JD vs resume matching."""

from __future__ import annotations

from functools import lru_cache

import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

from services.skills import extract_jd_keywords, extract_skill_match


@lru_cache(maxsize=1)
def get_embedding_model() -> SentenceTransformer:
    """Load sentence-transformers model once (cached)."""
    return SentenceTransformer("all-MiniLM-L6-v2")


def semantic_similarity_score(jd_text: str, resume_text: str) -> float:
    """Cosine similarity scaled to 0-100 using all-MiniLM-L6-v2."""
    if not jd_text.strip() or not resume_text.strip():
        return 0.0

    model = get_embedding_model()
    # Truncate very long documents for embedding efficiency
    jd_chunk = jd_text[:8000]
    resume_chunk = resume_text[:8000]
    embeddings = model.encode([jd_chunk, resume_chunk])
    sim = cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]
    return round(max(0.0, min(1.0, float(sim))) * 100, 1)


def keyword_overlap_score(jd_text: str, resume_text: str) -> float:
    """Percentage of JD keywords found in resume."""
    keywords = extract_jd_keywords(jd_text)
    if not keywords:
        return 50.0

    resume_lower = resume_text.lower()
    hits = sum(1 for kw in keywords if kw in resume_lower)
    return round((hits / len(keywords)) * 100, 1)


def compute_final_score(jd_text: str, resume_text: str) -> tuple[float, float, float, float]:
    """
    Final score = 60% semantic + 30% skill match + 10% keyword overlap.
    Returns (final_score, semantic, skill_match, keyword_overlap).
    """
    semantic = semantic_similarity_score(jd_text, resume_text)
    _, _, skill_match = extract_skill_match(jd_text, resume_text)
    keyword = keyword_overlap_score(jd_text, resume_text)

    final = round(0.6 * semantic + 0.3 * skill_match + 0.1 * keyword, 1)
    final = max(0.0, min(100.0, final))
    return final, semantic, skill_match, keyword


def fit_category(score: float) -> str:
    if score >= 85:
        return "Strong Fit"
    if score >= 70:
        return "Good Fit"
    return "Needs Review"
