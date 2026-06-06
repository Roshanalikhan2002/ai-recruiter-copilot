import { Link, useNavigate } from "react-router-dom";
import {
  FileSearch,
  Users,
  TrendingUp,
  Clock,
  ArrowRight,
  Sparkles,
  Play,
  Upload,
  BarChart3,
} from "lucide-react";
import Button from "../components/ui/Button";
import CandidateCard from "../components/candidates/CandidateCard";
import CandidateDetailModal from "../components/candidates/CandidateDetailModal";
import EmptyState from "../components/ui/EmptyState";
import DemoFallbackBadge from "../components/ui/DemoFallbackBadge";
import { useScreening } from "../context/ScreeningContext";
import { useToast } from "../context/ToastContext";
import { computeDashboardStats } from "../utils/analytics";
import { useState } from "react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { candidates, screeningHistory, loadDemoData, isDemoMode } = useScreening();
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const hasData = candidates.length > 0 || screeningHistory.length > 0;
  const stats = computeDashboardStats(screeningHistory, candidates);
  const topCandidates = [...candidates].sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  const statCards = [
    { label: "Total Screenings", value: stats.totalScreenings, icon: FileSearch, accent: "blue" },
    { label: "Candidates Reviewed", value: stats.candidatesReviewed, icon: Users, accent: "cyan" },
    { label: "Strong Fits", value: stats.strongFits, icon: TrendingUp, accent: "emerald" },
    { label: "Time Saved", value: `${stats.timeSavedHours}h`, icon: Clock, accent: "purple" },
  ];

  const accentClasses = {
    blue: "from-electric-500/20 to-electric-500/5 text-electric-400",
    cyan: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
    emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400",
    purple: "from-purple-500/20 to-purple-500/5 text-purple-400",
  };

  const handleLoadDemo = () => {
    loadDemoData();
    addToast("Demo data loaded successfully.", "success");
  };

  if (!hasData) {
    return (
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Dashboard</h1>
          <p className="text-slate-400 text-sm light:text-slate-500">
            Resume screening, candidate ranking, and interview preparation powered by AI.
          </p>
        </div>
        <EmptyState
          icon={Sparkles}
          title="Welcome to AI Recruiter Copilot"
          description="Upload resumes and a job description to get AI-powered candidate rankings — or load demo data to explore the full experience instantly."
          actionLabel="Start New Screening"
          onAction={() => navigate("/app/screening")}
          secondaryLabel="Load Demo Data"
          onSecondary={handleLoadDemo}
          tips={[
            { icon: Upload, text: "Upload PDF or DOCX resumes with a pasted job description" },
            { icon: BarChart3, text: "Get match scores, skill gaps, and interview questions" },
            { icon: Play, text: "Demo mode loads 5 AI/ML candidate profiles instantly" },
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
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            {isDemoMode && <DemoFallbackBadge />}
          </div>
          <p className="text-slate-400 text-sm light:text-slate-500">
            Resume screening, candidate ranking, and interview preparation powered by AI.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" icon={Play} onClick={handleLoadDemo}>
            Load Demo Data
          </Button>
          <Link to="/app/screening">
            <Button icon={Sparkles}>New Screening</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="glass rounded-2xl p-4 sm:p-5 hover:bg-white/10 transition-all duration-300">
            <div className={`inline-flex p-2 rounded-xl bg-linear-to-br ${accentClasses[accent]} mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs sm:text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 glass-strong rounded-2xl p-6">
          <h2 className="font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/app/screening"
              className="flex items-center justify-between p-3 rounded-xl glass hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <FileSearch className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-medium">Start New Screening</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </Link>
            <Link
              to="/app/candidates"
              className="flex items-center justify-between p-3 rounded-xl glass hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-400" />
                <span className="text-sm font-medium">View All Candidates</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
            </Link>
            <Link
              to="/app/reports"
              className="flex items-center justify-between p-3 rounded-xl glass hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-medium">View Reports</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
            </Link>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-linear-to-br from-electric-600/10 to-purple-500/10 border border-electric-500/20">
            <p className="text-sm font-semibold mb-1">Avg Match Score</p>
            <p className="text-3xl font-bold gradient-text">{stats.avgMatchScore || 0}%</p>
            <p className="text-xs text-slate-500 mt-1">Across all analyzed candidates</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Top Candidates</h2>
            {candidates.length > 0 && (
              <Link to="/app/candidates" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                View all →
              </Link>
            )}
          </div>

          {topCandidates.length > 0 ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {topCandidates.map((c) => (
                <CandidateCard key={c.id} candidate={c} onViewDetails={setSelectedCandidate} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No candidates in current session"
              description="Run a screening or load demo data to see ranked candidates."
              actionLabel="Load Demo Data"
              onAction={handleLoadDemo}
            />
          )}
        </div>
      </div>

      <CandidateDetailModal
        candidate={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}
