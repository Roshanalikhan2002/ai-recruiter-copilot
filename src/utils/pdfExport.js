/**
 * Frontend PDF reports via print-ready HTML (no extra dependencies).
 * Opens browser print dialog — user selects "Save as PDF".
 */

const BRAND = "AI Recruiter Copilot";
const SUBTITLE = "Resume screening, candidate ranking, and interview preparation powered by AI.";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function baseStyles() {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1e293b; line-height: 1.5; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { border-bottom: 3px solid #2563eb; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 22px; font-weight: 800; color: #0f172a; }
    .subtitle { font-size: 12px; color: #64748b; margin-top: 4px; }
    .meta { font-size: 11px; color: #94a3b8; margin-top: 8px; }
    h1 { font-size: 26px; color: #0f172a; margin-bottom: 8px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #2563eb; margin: 20px 0 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    .score-row { display: flex; gap: 24px; margin: 16px 0; }
    .score-box { background: #f1f5f9; border-radius: 8px; padding: 12px 16px; }
    .score-box .label { font-size: 11px; color: #64748b; text-transform: uppercase; }
    .score-box .value { font-size: 24px; font-weight: 800; color: #2563eb; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .badge-strong { background: #d1fae5; color: #065f46; }
    .badge-good { background: #cffafe; color: #155e75; }
    .badge-review { background: #fef3c7; color: #92400e; }
    .skills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .skill { font-size: 11px; padding: 3px 8px; border-radius: 4px; }
    .skill-match { background: #d1fae5; color: #065f46; }
    .skill-miss { background: #fef3c7; color: #92400e; }
    p, li { font-size: 13px; color: #334155; margin-bottom: 6px; }
    ul, ol { padding-left: 20px; margin-bottom: 12px; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 8px; }
    th { text-align: left; background: #f8fafc; padding: 8px; border-bottom: 2px solid #e2e8f0; color: #475569; }
    td { padding: 8px; border-bottom: 1px solid #f1f5f9; }
    @media print { body { padding: 20px; } }
  `;
}

function fitBadgeClass(recommendation) {
  if (recommendation === "Strong Fit") return "badge-strong";
  if (recommendation === "Good Fit") return "badge-good";
  return "badge-review";
}

function printHTML(html, title) {
  const win = window.open("", "_blank");
  if (!win) {
    throw new Error("Pop-up blocked. Please allow pop-ups to download PDF reports.");
  }
  win.document.write(`<!DOCTYPE html><html><head><title>${escapeHtml(title)}</title><style>${baseStyles()}</style></head><body>${html}</body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 400);
}

/** @param {import('../models/types').Candidate} candidate */
export function exportCandidatePDF(candidate) {
  const html = `
    <div class="header">
      <div class="brand">${BRAND}</div>
      <div class="subtitle">${SUBTITLE}</div>
      <div class="meta">Candidate Report · Generated ${new Date().toLocaleString()}</div>
    </div>

    <h1>${escapeHtml(candidate.name)}</h1>
    <span class="badge ${fitBadgeClass(candidate.recommendation)}">${escapeHtml(candidate.recommendation)}</span>

    <div class="score-row">
      <div class="score-box"><div class="label">Match Score</div><div class="value">${candidate.matchScore}%</div></div>
      <div class="score-box"><div class="label">Skill Match</div><div class="value">${candidate.skillMatch ?? candidate.matchScore}%</div></div>
      <div class="score-box"><div class="label">Experience</div><div class="value">${candidate.experienceYears ?? "—"} yrs</div></div>
    </div>

    <h2>AI Summary</h2>
    <p>${escapeHtml(candidate.summary)}</p>

    <h2>Resume Summary</h2>
    <p>${escapeHtml(candidate.resumeSummary || candidate.summary)}</p>

    <h2>Matched Skills</h2>
    <div class="skills">${(candidate.matchedSkills || []).map((s) => `<span class="skill skill-match">${escapeHtml(s)}</span>`).join("") || "<p>None identified</p>"}</div>

    <h2>Missing Skills</h2>
    <div class="skills">${(candidate.missingSkills || []).map((s) => `<span class="skill skill-miss">${escapeHtml(s)}</span>`).join("") || "<p>None identified</p>"}</div>

    <h2>Strengths</h2>
    <ul>${(candidate.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>

    <h2>Concerns</h2>
    <ul>${(candidate.concerns || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>

    <h2>Interview Questions</h2>
    <ol>${(candidate.interviewQuestions || []).map((q) => `<li>${escapeHtml(q)}</li>`).join("")}</ol>

    <h2>Suggested Next Step</h2>
    <p>${escapeHtml(candidate.suggestedNextStep)}</p>

    <div class="footer">Built with FastAPI, React, and local AI models · ${BRAND}</div>
  `;
  printHTML(html, `${candidate.name} — Candidate Report`);
}

/** @param {import('../models/types').Candidate[]} candidates @param {string} [jobTitle] */
export function exportScreeningSummaryPDF(candidates, jobTitle = "Screening Summary") {
  const sorted = [...candidates].sort((a, b) => b.matchScore - a.matchScore);
  const avg = sorted.length
    ? Math.round(sorted.reduce((s, c) => s + c.matchScore, 0) / sorted.length)
    : 0;
  const strong = sorted.filter((c) => c.recommendation === "Strong Fit").length;

  const html = `
    <div class="header">
      <div class="brand">${BRAND}</div>
      <div class="subtitle">${SUBTITLE}</div>
      <div class="meta">Screening Summary · Generated ${new Date().toLocaleString()}</div>
    </div>

    <h1>${escapeHtml(jobTitle)}</h1>

    <div class="score-row">
      <div class="score-box"><div class="label">Candidates</div><div class="value">${sorted.length}</div></div>
      <div class="score-box"><div class="label">Avg Score</div><div class="value">${avg}%</div></div>
      <div class="score-box"><div class="label">Strong Fits</div><div class="value">${strong}</div></div>
    </div>

    <h2>Candidate Rankings</h2>
    <table>
      <thead><tr><th>#</th><th>Name</th><th>Score</th><th>Fit</th><th>Experience</th><th>Top Skills</th></tr></thead>
      <tbody>
        ${sorted.map((c, i) => `
          <tr>
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(c.name)}</strong></td>
            <td>${c.matchScore}%</td>
            <td>${escapeHtml(c.recommendation)}</td>
            <td>${c.experienceYears ?? "—"} yrs</td>
            <td>${escapeHtml((c.matchedSkills || []).slice(0, 3).join(", "))}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div class="footer">Built with FastAPI, React, and local AI models · ${BRAND}</div>
  `;
  printHTML(html, `${jobTitle} — Screening Report`);
}
