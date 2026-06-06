/**
 * Screening API — POST /api/screening/analyze
 */

import { API_URL } from "./client";

/**
 * Call FastAPI screening analysis endpoint.
 * @param {{ jobDescription: string, jdFile: File|null, resumeFiles: File[] }} params
 * @returns {Promise<{ candidates: import('../models/types').Candidate[], source: 'api' }>}
 */
export async function analyzeScreening({ jobDescription, jdFile, resumeFiles }) {
  const formData = new FormData();

  if (jobDescription?.trim()) {
    formData.append("job_description", jobDescription.trim());
  }

  if (jdFile) {
    formData.append("jd_file", jdFile, jdFile.name);
  }

  if (!resumeFiles?.length) {
    throw new Error("At least one resume file is required.");
  }

  resumeFiles.forEach((file) => {
    formData.append("resumes", file, file.name);
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);

  let response;
  try {
    response = await fetch(`${API_URL}/api/screening/analyze`, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("Analysis timed out. The AI model may still be loading — please try again in a moment.");
    }
    throw new Error(
      `Cannot reach the analysis server at ${API_URL}. Start the backend with: cd backend && uvicorn main:app --reload`,
    );
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    let detail = `Analysis failed (HTTP ${response.status})`;
    try {
      const err = await response.json();
      detail = err.detail || detail;
    } catch {
      /* ignore */
    }
    throw new Error(formatApiError(detail));
  }

  const data = await response.json();
  const candidates = (data.candidates || []).map(mapApiCandidate);

  if (candidates.length === 0) {
    throw new Error("No candidates returned. Check that resume files contain readable text.");
  }

  // Surface per-file parsing issues returned by backend
  const emptyResults = candidates.filter((c) => c.matchScore === 0 && c.concerns?.length);
  if (emptyResults.length === candidates.length) {
    const files = emptyResults.map((c) => c.sourceFileName).filter(Boolean).join(", ");
    throw new Error(
      files
        ? `Could not extract text from: ${files}. Try PDF or DOCX with selectable text.`
        : "Could not extract readable text from uploaded resumes.",
    );
  }

  return { candidates, source: "api" };
}

function formatApiError(detail) {
  if (typeof detail !== "string") return JSON.stringify(detail);
  if (detail.includes("Could not extract") || detail.includes("No readable text")) {
    return `${detail} Tip: Use PDF or DOCX files with selectable text, not scanned images.`;
  }
  if (detail.includes("Unsupported")) {
    return `${detail} Allowed formats: PDF, DOC, DOCX, TXT.`;
  }
  return detail;
}

/**
 * Map backend candidate shape to frontend Candidate model.
 * @param {Object} api
 * @returns {import('../models/types').Candidate}
 */
export function mapApiCandidate(api) {
  return {
    id: api.id,
    name: api.name,
    matchScore: Math.round(api.matchScore ?? 0),
    skillMatch: Math.round(api.skillMatch ?? api.matchScore ?? 0),
    missingSkills: api.missingSkills ?? [],
    experienceYears: parseExperienceYears(api.experienceEstimate),
    experienceEstimate: api.experienceEstimate ?? "",
    summary: api.summary ?? "",
    recommendation: api.fitCategory ?? "Needs Review",
    matchedSkills: api.matchedSkills ?? [],
    strengths: api.strengths ?? [],
    concerns: api.concerns ?? [],
    interviewQuestions: api.interviewQuestions ?? [],
    suggestedNextStep: api.suggestedNextStep ?? "",
    resumeSummary: api.resumeSummary ?? api.summary ?? "",
    sourceFileName: api.sourceFileName ?? "",
  };
}

/** @param {string} estimate */
function parseExperienceYears(estimate) {
  if (!estimate) return 0;
  const plusMatch = estimate.match(/(\d+)\+/);
  if (plusMatch) return parseInt(plusMatch[1], 10);

  const rangeMatch = estimate.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (rangeMatch) {
    return Math.round((parseInt(rangeMatch[1], 10) + parseInt(rangeMatch[2], 10)) / 2);
  }

  const yearsMatch = estimate.match(/(\d+)/);
  if (yearsMatch) return parseInt(yearsMatch[1], 10);

  if (/senior|lead|principal|staff|director/i.test(estimate)) return 7;
  if (/mid/i.test(estimate)) return 4;
  if (/junior|entry|intern|graduate/i.test(estimate)) return 2;

  return 0;
}
