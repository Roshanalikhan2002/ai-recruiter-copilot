import { useMemo, useState } from "react";
import { ChevronDown, Users, Search, Play, FileSearch } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import FilterTabs from "../components/ui/FilterTabs";
import CandidateCard from "../components/candidates/CandidateCard";
import CandidateDetailModal from "../components/candidates/CandidateDetailModal";
import EmptyState from "../components/ui/EmptyState";
import DemoFallbackBadge from "../components/ui/DemoFallbackBadge";
import Button from "../components/ui/Button";
import { ShimmerGrid } from "../components/ui/Shimmer";
import { useScreening } from "../context/ScreeningContext";
import { useToast } from "../context/ToastContext";

const filterTabs = [
  { value: "all", label: "All" },
  { value: "Strong Fit", label: "Strong Fit" },
  { value: "Good Fit", label: "Good Fit" },
  { value: "Needs Review", label: "Needs Review" },
];

const sortOptions = [
  { value: "score-desc", label: "Highest Match Score" },
  { value: "score-asc", label: "Lowest Match Score" },
  { value: "experience", label: "Most Experience" },
  { value: "missing", label: "Fewest Missing Skills" },
];

export default function CandidatesPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    candidates,
    isAnalyzing,
    analysisComplete,
    lastAnalyzedAt,
    isDemoMode,
    loadDemoData,
  } = useScreening();
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("score-desc");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAndSorted = useMemo(() => {
    let result = [...candidates];
    if (activeFilter !== "all") {
      result = result.filter((c) => c.recommendation === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.matchedSkills.some((s) => s.toLowerCase().includes(q)),
      );
    }
    if (sortBy === "score-desc") result.sort((a, b) => b.matchScore - a.matchScore);
    else if (sortBy === "score-asc") result.sort((a, b) => a.matchScore - b.matchScore);
    else if (sortBy === "experience") result.sort((a, b) => b.experienceYears - a.experienceYears);
    else if (sortBy === "missing") result.sort((a, b) => a.missingSkills.length - b.missingSkills.length);
    return result;
  }, [candidates, activeFilter, sortBy, searchQuery]);

  const tabsWithCounts = filterTabs.map((tab) => ({
    ...tab,
    count:
      tab.value === "all"
        ? candidates.length
        : candidates.filter((c) => c.recommendation === tab.value).length,
  }));

  const handleLoadDemo = () => {
    loadDemoData();
    addToast("Demo data loaded successfully.", "success");
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl font-bold">Analyzing Candidates...</h1>
        <ShimmerGrid count={Math.max(candidates.length, 3)} />
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="max-w-7xl mx-auto animate-fade-in">
        <EmptyState
          icon={Users}
          title="No candidates yet"
          description="Upload resumes and run a screening to get AI-powered rankings — or load demo data to explore the platform instantly."
          actionLabel="Start New Screening"
          onAction={() => navigate("/app/screening")}
          secondaryLabel="Load Demo Data"
          onSecondary={handleLoadDemo}
          tips={[
            { icon: FileSearch, text: "Paste a job description and upload PDF/DOCX resumes" },
            { icon: Play, text: "Demo loads 5 AI/ML engineer profiles with full analysis" },
          ]}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h1 className="text-2xl sm:text-3xl font-bold">
              {analysisComplete ? "Screening Results" : "Candidates"}
            </h1>
            {isDemoMode && <DemoFallbackBadge />}
          </div>
          <p className="text-slate-400 text-sm light:text-slate-500">
            {filteredAndSorted.length} candidate{filteredAndSorted.length !== 1 ? "s" : ""} ranked by AI match score
            {lastAnalyzedAt && (
              <span className="block text-xs mt-0.5">
                Last analyzed {new Date(lastAnalyzedAt).toLocaleString()}
              </span>
            )}
          </p>
        </div>

        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none glass rounded-xl pl-4 pr-10 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-electric-500/50 cursor-pointer light:bg-white"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name or skill..."
          className="w-full glass rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/50 light:bg-white light:text-slate-900"
        />
      </div>

      <FilterTabs tabs={tabsWithCounts} active={activeFilter} onChange={setActiveFilter} />

      {filteredAndSorted.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredAndSorted.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              onViewDetails={setSelectedCandidate}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="No candidates match your filters"
          description="Try adjusting your filters or search query."
          actionLabel="Clear Filters"
          onAction={() => {
            setActiveFilter("all");
            setSearchQuery("");
          }}
        />
      )}

      <div className="text-center pt-2">
        <Link to="/app/screening">
          <Button variant="secondary">Run Another Screening</Button>
        </Link>
      </div>

      <CandidateDetailModal
        candidate={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}
