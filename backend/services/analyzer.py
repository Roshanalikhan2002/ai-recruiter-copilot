"""Candidate analysis orchestration — summaries, experience, interview questions."""

from __future__ import annotations

import re
import uuid
from typing import Any

from services.parser import extract_text_from_file, infer_candidate_name
from services.scoring import compute_final_score, fit_category
from services.skills import extract_jd_keywords, extract_skill_match, find_skills_in_text

_WORD_NUMBERS = {
    "one": 1,
    "two": 2,
    "three": 3,
    "four": 4,
    "five": 5,
    "six": 6,
    "seven": 7,
    "eight": 8,
    "nine": 9,
    "ten": 10,
}


def estimate_experience(resume_text: str, jd_text: str) -> str:
    """Detect years of experience via regex and seniority keywords."""
    text = f"{resume_text}\n{jd_text}".lower()

    patterns = [
        r"(\d+)\s*\+\s*(?:years|yrs)",
        r"(\d+)\s*(?:\+?\s*(?:years|yrs))",
        r"(\d+)\s*[-–]\s*(\d+)\s*(?:years|yrs)",
    ]

    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            groups = match.groups()
            if len(groups) == 2:
                return f"{groups[0]}-{groups[1]} years"
            years = int(groups[0])
            plus = "+" if "+" in match.group(0) else ""
            return f"{years}{plus} years"

    word_match = re.search(
        r"\b(one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:years|yrs)\b",
        text,
    )
    if word_match:
        n = _WORD_NUMBERS[word_match.group(1)]
        return f"{n} years"

    if re.search(r"\b(principal|staff|lead|director|head of)\b", text):
        return "8+ years (senior/lead level)"
    if re.search(r"\bsenior\b", text):
        return "5-8 years (senior level)"
    if re.search(r"\b(mid[- ]?level|intermediate)\b", text):
        return "3-5 years (mid-level)"
    if re.search(r"\b(junior|entry[- ]?level|graduate|intern)\b", text):
        return "0-2 years (junior level)"

    return "Experience not explicitly stated"


def generate_summary(
    name: str,
    fit: str,
    matched: list[str],
    missing: list[str],
    experience: str,
    score: float,
) -> str:
    """Rule-based AI summary without paid API."""
    top_skills = ", ".join(matched[:4]) if matched else "limited listed skill overlap"
    missing_part = (
        f" Key gaps include {', '.join(missing[:3])}."
        if missing
        else " No major skill gaps detected against the JD skill list."
    )
    return (
        f"{name} is classified as a {fit} with an overall match score of {score}%. "
        f"Estimated experience: {experience}. "
        f"Strong alignment in {top_skills}.{missing_part}"
    ).strip()


def generate_strengths(matched: list[str], resume_text: str, score: float) -> list[str]:
    strengths: list[str] = []
    if matched:
        strengths.append(f"Demonstrates proficiency in {', '.join(matched[:3])}")
    if score >= 80:
        strengths.append("High semantic alignment between resume and job description")
    if re.search(r"\b(lead|managed|mentor|team)\b", resume_text, re.I):
        strengths.append("Shows leadership or team collaboration experience")
    if re.search(r"\b(shipped|deployed|production|scaled)\b", resume_text, re.I):
        strengths.append("Evidence of delivering production-ready work")
    if not strengths:
        strengths.append("Resume contains relevant background worth further review")
    return strengths[:4]


def generate_concerns(missing: list[str], resume_text: str, score: float, warnings: list[str]) -> list[str]:
    concerns: list[str] = list(warnings)
    if missing:
        concerns.append(f"Missing key JD skills: {', '.join(missing[:4])}")
    if score < 70:
        concerns.append("Overall match score suggests partial alignment with role requirements")
    if len(resume_text) < 200:
        concerns.append("Resume text is very short — parsing may be incomplete")
    if not concerns:
        concerns.append("No major concerns identified from automated screening")
    return concerns[:4]


def generate_interview_questions(
    matched: list[str],
    missing: list[str],
    jd_text: str,
    name: str,
) -> list[str]:
    """Generate 5 dynamic interview questions based on skills and JD."""
    jd_keywords = extract_jd_keywords(jd_text, limit=5)
    questions: list[str] = []

    if matched:
        skill = matched[0]
        questions.append(
            f"Can you describe a recent project where you used {skill} and the impact you delivered?"
        )
    if len(matched) > 1:
        questions.append(
            f"How would you compare your experience with {matched[0]} versus {matched[1]} in production environments?"
        )
    if missing:
        gap = missing[0]
        questions.append(
            f"The role requires {gap}, which isn't prominent on your resume. How would you ramp up in this area?"
        )
    if jd_keywords:
        kw = jd_keywords[0]
        questions.append(
            f"This position emphasizes {kw}. Tell us about your hands-on experience related to that."
        )
    questions.append(
        f"What motivated you to apply for this role, {name.split()[0]}, and how does your background fit our team?"
    )

    # Ensure exactly 5 unique questions
    defaults = [
        "Walk us through your most challenging technical problem and how you solved it.",
        "How do you prioritize learning new tools when project deadlines are tight?",
        "Describe a time you received critical feedback and how you incorporated it.",
    ]
    for q in defaults:
        if len(questions) >= 5:
            break
        if q not in questions:
            questions.append(q)

    return questions[:5]


def suggested_next_step(fit: str) -> str:
    if fit == "Strong Fit":
        return "Schedule a technical interview with the hiring manager within 48 hours."
    if fit == "Good Fit":
        return "Proceed to a phone screen to validate skill depth and culture fit."
    return "Hold for pipeline review — consider only if higher-ranked candidates are unavailable."


def analyze_resume(
    resume_bytes: bytes,
    filename: str,
    jd_text: str,
) -> dict[str, Any]:
    """Analyze a single resume against the job description."""
    resume_text, warning = extract_text_from_file(resume_bytes, filename)
    warnings: list[str] = []
    if warning:
        warnings.append(warning)

    if not resume_text:
        name = infer_candidate_name("", filename)
        return {
            "id": str(uuid.uuid4()),
            "name": name,
            "matchScore": 0,
            "skillMatch": 0,
            "fitCategory": "Needs Review",
            "matchedSkills": [],
            "missingSkills": find_skills_in_text(jd_text),
            "experienceEstimate": "Unknown",
            "summary": f"Could not extract readable text from {filename}. Please verify the file format.",
            "strengths": [],
            "concerns": warnings or [f"Unable to parse resume file: {filename}"],
            "interviewQuestions": generate_interview_questions([], find_skills_in_text(jd_text), jd_text, name),
            "suggestedNextStep": "Request a readable PDF or DOCX version of the resume.",
            "resumeSummary": "",
            "sourceFileName": filename,
            "semanticScore": 0,
            "keywordScore": 0,
        }

    name = infer_candidate_name(resume_text, filename)
    final_score, semantic, skill_match, keyword = compute_final_score(jd_text, resume_text)
    matched, missing, _ = extract_skill_match(jd_text, resume_text)
    fit = fit_category(final_score)
    experience = estimate_experience(resume_text, jd_text)

    resume_summary = (
        f"{name} — resume parsed from {filename}. "
        f"Experience estimate: {experience}. "
        f"Skills identified: {', '.join(find_skills_in_text(resume_text)[:8]) or 'none from predefined list'}."
    )

    return {
        "id": str(uuid.uuid4()),
        "name": name,
        "matchScore": final_score,
        "skillMatch": skill_match,
        "fitCategory": fit,
        "matchedSkills": matched,
        "missingSkills": missing,
        "experienceEstimate": experience,
        "summary": generate_summary(name, fit, matched, missing, experience, final_score),
        "strengths": generate_strengths(matched, resume_text, final_score),
        "concerns": generate_concerns(missing, resume_text, final_score, warnings),
        "interviewQuestions": generate_interview_questions(matched, missing, jd_text, name),
        "suggestedNextStep": suggested_next_step(fit),
        "resumeSummary": resume_summary,
        "sourceFileName": filename,
        "semanticScore": semantic,
        "keywordScore": keyword,
    }


def analyze_batch(resumes: list[tuple[bytes, str]], jd_text: str) -> list[dict[str, Any]]:
    """Analyze multiple resumes and return sorted by match score descending."""
    results = [analyze_resume(content, filename, jd_text) for content, filename in resumes]
    return sorted(results, key=lambda c: c["matchScore"], reverse=True)
