/**
 * Compute report metrics from candidate data — replace with GET /api/reports/summary.
 */

/** @param {import('../models/types').Candidate[]} candidates */
export function computeCandidateStats(candidates) {
  if (!candidates.length) {
    return {
      totalResumes: 0,
      strongFits: 0,
      avgMatchScore: 0,
      timeSavedMinutes: 0,
      timeSavedLabel: "0 hrs",
    };
  }

  const strongFits = candidates.filter((c) => c.recommendation === "Strong Fit").length;
  const avgMatchScore = Math.round(
    candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length,
  );
  // ~15 min saved per resume vs manual review
  const timeSavedMinutes = candidates.length * 15;
  const hours = Math.floor(timeSavedMinutes / 60);
  const mins = timeSavedMinutes % 60;
  const timeSavedLabel = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  return {
    totalResumes: candidates.length,
    strongFits,
    avgMatchScore,
    timeSavedMinutes,
    timeSavedLabel,
  };
}

/** @param {import('../models/types').ScreeningSession[]} history */
export function computeDashboardStats(history, currentCandidates) {
  const allCandidates = [
    ...currentCandidates,
    ...history.flatMap((s) => s.candidates),
  ];

  const uniqueById = [...new Map(allCandidates.map((c) => [c.id, c])).values()];
  const stats = computeCandidateStats(uniqueById);

  return {
    totalScreenings: history.length,
    candidatesReviewed: uniqueById.length,
    strongFits: stats.strongFits,
    avgMatchScore: stats.avgMatchScore,
    timeSavedHours: Math.round(stats.timeSavedMinutes / 60),
  };
}

/** @param {import('../models/types').Candidate[]} candidates */
export function getFitDistribution(candidates) {
  return {
    strongFit: candidates.filter((c) => c.recommendation === "Strong Fit").length,
    goodFit: candidates.filter((c) => c.recommendation === "Good Fit").length,
    needsReview: candidates.filter((c) => c.recommendation === "Needs Review").length,
  };
}

/** Extract a short job title from pasted JD text. */
export function extractJobTitle(jobDescription) {
  const firstLine = jobDescription.trim().split("\n")[0]?.trim() || "";
  if (firstLine.length > 60) return firstLine.slice(0, 57) + "...";
  return firstLine || "Untitled Screening";
}
