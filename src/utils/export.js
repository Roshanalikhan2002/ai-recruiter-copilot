/**
 * Frontend export utilities — replace with GET /api/reports/export when backend is ready.
 */

/** @param {import('../models/types').Candidate[]} candidates */
export function exportCandidatesCSV(candidates) {
  const headers = [
    "Name",
    "Match Score",
    "Skill Match",
    "Recommendation",
    "Experience (years)",
    "Matched Skills",
    "Missing Skills",
    "Summary",
    "Source File",
  ];

  const rows = candidates.map((c) => [
    c.name,
    c.matchScore,
    c.skillMatch,
    c.recommendation,
    c.experienceYears,
    c.matchedSkills.join("; "),
    c.missingSkills.join("; "),
    `"${c.summary.replace(/"/g, '""')}"`,
    c.sourceFileName || "",
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadFile(csv, "candidates-report.csv", "text/csv;charset=utf-8;");
}

/** @param {import('../models/types').Candidate[]} candidates */
export function exportCandidatesJSON(candidates) {
  const payload = {
    exportedAt: new Date().toISOString(),
    totalCandidates: candidates.length,
    candidates,
  };
  downloadFile(JSON.stringify(payload, null, 2), "candidates-report.json", "application/json");
}

/** @param {import('../models/types').Candidate} candidate */
export function exportSingleCandidateJSON(candidate) {
  downloadFile(
    JSON.stringify({ exportedAt: new Date().toISOString(), candidate }, null, 2),
    `${candidate.name.replace(/\s+/g, "-").toLowerCase()}-report.json`,
    "application/json",
  );
}

export { exportCandidatePDF, exportScreeningSummaryPDF } from "./pdfExport";

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
