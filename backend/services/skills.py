"""Predefined skills list and skill extraction helpers."""

from __future__ import annotations

import re
from typing import Iterable

SKILLS_LIST = [
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Django",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Docker",
    "AWS",
    "Azure",
    "GCP",
    "LangChain",
    "LangGraph",
    "RAG",
    "LLM",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "REST API",
    "Git",
    "CI/CD",
    "Kubernetes",
]

# Longer phrases first to avoid partial matches (e.g. "Machine Learning" before "Learning")
_SORTED_SKILLS = sorted(SKILLS_LIST, key=len, reverse=True)

_ALIASES = {
    "react.js": "React",
    "reactjs": "React",
    "node": "Node.js",
    "nodejs": "Node.js",
    "postgres": "PostgreSQL",
    "postgresql": "PostgreSQL",
    "ml": "Machine Learning",
    "dl": "Deep Learning",
    "sklearn": "Scikit-learn",
    "scikit learn": "Scikit-learn",
    "rest apis": "REST API",
    "restful api": "REST API",
    "amazon web services": "AWS",
    "google cloud": "GCP",
    "gcp cloud": "GCP",
    "nextjs": "Next.js",
    "fast api": "FastAPI",
    "ci cd": "CI/CD",
    "cicd": "CI/CD",
    "k8s": "Kubernetes",
}


def _normalize(text: str) -> str:
    return re.sub(r"\s+", " ", text.lower()).strip()


def find_skills_in_text(text: str) -> list[str]:
    """Return canonical skills found in text."""
    if not text:
        return []

    normalized = _normalize(text)
    found: set[str] = set()

    for skill in _SORTED_SKILLS:
        pattern = re.escape(skill.lower()).replace(r"\ ", r"[\s\-]?")
        if re.search(rf"\b{pattern}\b", normalized):
            found.add(skill)

    for alias, canonical in _ALIASES.items():
        if alias in normalized:
            found.add(canonical)

    return sorted(found, key=lambda s: SKILLS_LIST.index(s))


def extract_skill_match(jd_text: str, resume_text: str) -> tuple[list[str], list[str], float]:
    """
    Extract matched and missing skills relative to JD requirements.
    Returns (matched_skills, missing_skills, skill_match_percentage).
    """
    jd_skills = find_skills_in_text(jd_text)
    resume_skills = set(find_skills_in_text(resume_text))

    if not jd_skills:
        # If JD mentions no known skills, compare resume skills against full list overlap with JD keywords
        jd_skills = [s for s in SKILLS_LIST if s.lower() in _normalize(jd_text)]

    if not jd_skills:
        overlap = find_skills_in_text(resume_text)
        return overlap, [], 100.0 if overlap else 50.0

    matched = [s for s in jd_skills if s in resume_skills]
    missing = [s for s in jd_skills if s not in resume_skills]
    pct = round((len(matched) / len(jd_skills)) * 100, 1)
    return matched, missing, pct


def extract_jd_keywords(jd_text: str, limit: int = 15) -> list[str]:
    """Extract meaningful keywords from JD for overlap scoring."""
    stopwords = {
        "about", "above", "after", "again", "all", "also", "and", "any", "are", "been",
        "being", "both", "but", "can", "could", "did", "does", "each", "for", "from",
        "have", "having", "here", "how", "into", "its", "just", "more", "most", "not",
        "only", "other", "our", "out", "over", "some", "such", "than", "that", "the",
        "their", "them", "then", "there", "these", "they", "this", "those", "through",
        "under", "very", "what", "when", "where", "which", "while", "will", "with",
        "would", "your", "role", "team", "work", "working", "experience", "required",
        "preferred", "ability", "skills", "skill", "years", "year",
    }
    words = re.findall(r"[a-zA-Z][a-zA-Z0-9+#./-]{1,}", jd_text.lower())
    freq: dict[str, int] = {}
    for w in words:
        if len(w) < 3 or w in stopwords:
            continue
        freq[w] = freq.get(w, 0) + 1
    ranked = sorted(freq.items(), key=lambda x: (-x[1], -len(x[0])))
    return [w for w, _ in ranked[:limit]]
