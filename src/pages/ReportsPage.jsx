import { FileText, TrendingUp, Target, Clock, Download, FileJson, Play, BarChart3 } from "lucide-react";
import SummaryCard from "../components/reports/SummaryCard";
import ChartPlaceholder from "../components/reports/ChartPlaceholder";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import DemoFallbackBadge from "../components/ui/DemoFallbackBadge";
import { useScreening } from "../context/ScreeningContext";
import { useToast } from "../context/ToastContext";
import { computeCandidateStats, getFitDistribution } from "../utils/analytics";
import {
  exportCandidatesCSV,
  exportCandidatesJSON,
  exportScreeningSummaryPDF,
} from "../utils/export";
import { Link, useNavigate } from "react-router-dom";

export default function ReportsPage() {
  const navigate = useNavigate();
  const { candidates, screeningHistory, isDemoMode, loadDemoData } = useScreening();
  const { addToast } = useToast();

  const stats = computeCandidateStats(candidates);
  const distribution = getFitDistribution(candidates);
  const jobTitle = screeningHistory[0]?.jobTitle || "Screening Summary";

  const handleExportCSV = () => {
    if (candidates.length === 0) return addToast("No candidate data to export.", "warning");
    exportCandidatesCSV(candidates);
    addToast("CSV report downloaded successfully", "success");
  };

  const handleExportJSON = () => {
    if (candidates.length === 0) return addToast("No candidate data to export.", "warning");
    exportCandidatesJSON(candidates);
    addToast("JSON report downloaded successfully", "success");
  };

  const handleExportPDF = () => {
    if (candidates.length === 0) return addToast("No candidate data to export.", "warning");
    try {
      exportScreeningSummaryPDF(candidates, jobTitle);
      addToast("PDF report opened — use Print → Save as PDF", "success");
    } catch (err) {
      addToast(err instanceof Error ? err.message : "PDF export failed", "error");
    }
  };

  const handleLoadDemo = () => {
    loadDemoData();
    addToast("Demo data loaded successfully.", "success");
  };

  if (candidates.length === 0) {
    return (
      <div className="max-w-7xl mx-auto animate-fade-in">
        <EmptyState
          icon={BarChart3}
          title="No reports available yet"
          description="Complete a screening to unlock analytics, rankings, and exportable reports — or load demo data to preview the reports dashboard."
          actionLabel="Start New Screening"
          onAction={() => navigate("/app/screening")}
          secondaryLabel="Load Demo Data"
          onSecondary={handleLoadDemo}
          tips={[
            { icon: FileText, text: "Export screening summaries as PDF, CSV, or JSON" },
            { icon: Play, text: "Demo mode includes 5 candidates and screening history" },
          ]}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h1 className="text-2xl sm:text-3xl font-bold">Reports</h1>
            {isDemoMode && <DemoFallbackBadge />}
          </div>
          <p className="text-slate-400 text-sm light:text-slate-500">
            Hiring analytics from your latest screening session.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="primary" icon={Download} onClick={handleExportPDF}>
            Download PDF
          </Button>
          <Button variant="secondary" icon={Download} onClick={handleExportCSV}>
            Download CSV
          </Button>
          <Button variant="outline" icon={FileJson} onClick={handleExportJSON}>
            Download JSON
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard title="Total Resumes" value={stats.totalResumes} icon={FileText} accent="blue" />
        <SummaryCard title="Strong Fits" value={stats.strongFits} icon={TrendingUp} accent="emerald" />
        <SummaryCard title="Average Match Score" value={`${stats.avgMatchScore}%`} icon={Target} accent="cyan" />
        <SummaryCard title="Time Saved" value={stats.timeSavedLabel} subtitle="vs manual screening" icon={Clock} accent="purple" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <ChartPlaceholder title="Screenings Over Time" type="bar" />
        <ChartPlaceholder title="Match Score Trend" type="line" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <ChartPlaceholder
            title="Candidate Distribution"
            type="donut"
            height="h-56"
            distribution={distribution}
            total={candidates.length}
          />
        </div>

        <div className="md:col-span-2 glass rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-sm">Candidate Rankings</h3>
            <Link to="/app/candidates" className="text-xs text-cyan-400 hover:text-cyan-300">
              View all →
            </Link>
          </div>

          <div className="hidden sm:block overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-white/5">
                  <th className="px-5 py-3 font-medium">Candidate</th>
                  <th className="px-5 py-3 font-medium">Match</th>
                  <th className="px-5 py-3 font-medium">Fit</th>
                  <th className="px-5 py-3 font-medium">Experience</th>
                  <th className="px-5 py-3 font-medium">Missing Skills</th>
                </tr>
              </thead>
              <tbody>
                {[...candidates]
                  .sort((a, b) => b.matchScore - a.matchScore)
                  .map((c) => (
                    <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-5 py-3 font-medium">{c.name}</td>
                      <td className="px-5 py-3 text-cyan-400">{c.matchScore}%</td>
                      <td className="px-5 py-3">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            c.recommendation === "Strong Fit"
                              ? "bg-emerald-500/15 text-emerald-400"
                              : c.recommendation === "Good Fit"
                                ? "bg-cyan-500/15 text-cyan-400"
                                : "bg-amber-500/15 text-amber-400"
                          }`}
                        >
                          {c.recommendation}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-400">{c.experienceYears} yrs</td>
                      <td className="px-5 py-3 text-slate-500">{c.missingSkills.length}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="sm:hidden divide-y divide-white/5">
            {[...candidates]
              .sort((a, b) => b.matchScore - a.matchScore)
              .map((c) => (
                <div key={c.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{c.name}</p>
                    <p className="text-sm font-bold text-cyan-400">{c.matchScore}%</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div><p className="text-slate-500">Fit</p><p className="font-semibold">{c.recommendation}</p></div>
                    <div><p className="text-slate-500">Experience</p><p className="font-semibold">{c.experienceYears} yrs</p></div>
                    <div><p className="text-slate-500">Missing</p><p className="font-semibold">{c.missingSkills.length}</p></div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {screeningHistory.length > 0 && (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h3 className="font-semibold text-sm">Screening History</h3>
          </div>
          <div className="divide-y divide-white/5">
            {screeningHistory.slice(0, 5).map((session) => (
              <div key={session.id} className="px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{session.jobTitle}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(session.analyzedAt).toLocaleString()} · {session.resumeCount} resumes
                  </p>
                </div>
                <div className="flex gap-4 text-xs">
                  <span className="text-emerald-400">{session.strongFits} strong fits</span>
                  <span className="text-cyan-400">{session.avgMatchScore}% avg</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
