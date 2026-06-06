import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { analyzeScreening as analyzeScreeningAPI } from "../api/screening";
import { computeCandidateStats, extractJobTitle } from "../utils/analytics";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../utils/storage";
import {
  demoJobDescription,
  demoResumeFiles,
  demoCandidates,
  buildDemoScreeningHistory,
} from "../data/demoData";

const DEFAULT_STATE = {
  jobDescription: "",
  resumeFiles: [],
  jdFile: null,
  candidates: [],
  screeningHistory: [],
  lastAnalyzedAt: null,
  isDemoMode: false,
};

const ScreeningContext = createContext(null);

export function ScreeningProvider({ children }) {
  const [state, setState] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SCREENING, DEFAULT_STATE),
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(
    () => (loadFromStorage(STORAGE_KEYS.SCREENING, DEFAULT_STATE).candidates?.length ?? 0) > 0,
  );
  const [analysisError, setAnalysisError] = useState(null);
  const [analysisSource, setAnalysisSource] = useState(
    () => loadFromStorage(STORAGE_KEYS.SCREENING, DEFAULT_STATE).isDemoMode ? "demo" : null,
  );

  const isDemoMode = state.isDemoMode ?? false;

  /** In-memory file blobs (not persisted to localStorage) */
  const fileBlobsRef = useRef({ resumes: new Map(), jd: null });

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SCREENING, {
      jobDescription: state.jobDescription,
      resumeFiles: state.resumeFiles,
      jdFile: state.jdFile,
      candidates: state.candidates,
      screeningHistory: state.screeningHistory,
      lastAnalyzedAt: state.lastAnalyzedAt,
      isDemoMode: state.isDemoMode ?? false,
    });
  }, [state]);

  const setJobDescription = useCallback((value) => {
    setState((prev) => ({ ...prev, jobDescription: value, isDemoMode: false }));
  }, []);

  const addResumeFiles = useCallback((validFiles) => {
    const newFiles = validFiles.map((file, i) => {
      const id = `${Date.now()}-resume-${i}-${Math.random().toString(36).slice(2, 7)}`;
      fileBlobsRef.current.resumes.set(id, file);
      return { id, name: file.name, size: file.size, type: file.type };
    });
    setState((prev) => ({
      ...prev,
      resumeFiles: [...prev.resumeFiles, ...newFiles],
      isDemoMode: false,
    }));
    return newFiles.length;
  }, []);

  const setJdFile = useCallback((file) => {
    const id = `${Date.now()}-jd`;
    fileBlobsRef.current.jd = file;
    setState((prev) => ({
      ...prev,
      jdFile: { id, name: file.name, size: file.size, type: file.type },
      isDemoMode: false,
    }));
  }, []);

  const removeResumeFile = useCallback((id) => {
    fileBlobsRef.current.resumes.delete(id);
    setState((prev) => ({
      ...prev,
      resumeFiles: prev.resumeFiles.filter((f) => f.id !== id),
    }));
  }, []);

  const removeJdFile = useCallback(() => {
    fileBlobsRef.current.jd = null;
    setState((prev) => ({ ...prev, jdFile: null }));
  }, []);

  /** Load portfolio demo data — sample JD, 5 candidates, screening history */
  const loadDemoData = useCallback(() => {
    fileBlobsRef.current = { resumes: new Map(), jd: null };
    const candidates = [...demoCandidates];
    const history = buildDemoScreeningHistory(candidates);

    setState({
      jobDescription: demoJobDescription,
      resumeFiles: demoResumeFiles,
      jdFile: null,
      candidates,
      screeningHistory: history,
      lastAnalyzedAt: history[0].analyzedAt,
      isDemoMode: true,
    });
    setAnalysisSource("demo");
    setAnalysisComplete(true);
    setAnalysisError(null);
    setIsAnalyzing(false);
  }, []);

  /**
   * Analyze via FastAPI — no mock fallback; errors preserve uploaded files & JD.
   * @returns {Promise<{ candidates: import('../models/types').Candidate[], source: string, error?: string }>}
   */
  const analyzeCandidates = useCallback(async () => {
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setAnalysisError(null);
    setAnalysisSource(null);

    let snapshot;
    setState((prev) => {
      snapshot = prev;
      return prev;
    });

    const resumeFileList = snapshot.resumeFiles
      .map((meta) => fileBlobsRef.current.resumes.get(meta.id))
      .filter(Boolean);

    if (resumeFileList.length === 0) {
      setIsAnalyzing(false);
      const msg =
        snapshot.resumeFiles.length > 0
          ? "Resume files were lost after page reload. Please re-upload your resumes and try again."
          : "Please upload at least one resume before analyzing.";
      setAnalysisError(msg);
      return { candidates: [], source: "error", error: msg };
    }

    try {
      const result = await analyzeScreeningAPI({
        jobDescription: snapshot.jobDescription.trim(),
        jdFile: fileBlobsRef.current.jd,
        resumeFiles: resumeFileList,
      });

      const sorted = [...result.candidates].sort((a, b) => b.matchScore - a.matchScore);
      const stats = computeCandidateStats(sorted);

      const session = {
        id: `screening-${Date.now()}`,
        jobTitle: extractJobTitle(
          snapshot.jobDescription.trim() ||
            (snapshot.jdFile ? snapshot.jdFile.name.replace(/\.(pdf|doc|docx|txt)$/i, "") : ""),
        ),
        resumeCount: snapshot.resumeFiles.length,
        candidates: sorted,
        analyzedAt: new Date().toISOString(),
        avgMatchScore: stats.avgMatchScore,
        strongFits: stats.strongFits,
        source: "api",
      };

      setState((prev) => ({
        ...prev,
        candidates: sorted,
        screeningHistory: [session, ...prev.screeningHistory].slice(0, 20),
        lastAnalyzedAt: session.analyzedAt,
        isDemoMode: false,
      }));

      setAnalysisSource("api");
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      return { candidates: sorted, source: "api" };
    } catch (apiError) {
      const message =
        apiError instanceof Error ? apiError.message : "Analysis failed. Please try again.";
      setAnalysisError(message);
      setIsAnalyzing(false);
      setAnalysisComplete(false);
      // JD and uploaded files remain in state — nothing cleared
      return { candidates: [], source: "error", error: message };
    }
  }, []);

  const resetScreening = useCallback(() => {
    fileBlobsRef.current = { resumes: new Map(), jd: null };
    setState((prev) => ({
      ...prev,
      jobDescription: "",
      resumeFiles: [],
      jdFile: null,
      isDemoMode: false,
    }));
    setAnalysisComplete(false);
    setAnalysisError(null);
    setAnalysisSource(null);
  }, []);

  const clearCandidates = useCallback(() => {
    setState((prev) => ({ ...prev, candidates: [], isDemoMode: false }));
    setAnalysisComplete(false);
    setAnalysisSource(null);
  }, []);

  return (
    <ScreeningContext.Provider
      value={{
        jobDescription: state.jobDescription,
        setJobDescription,
        resumeFiles: state.resumeFiles,
        jdFile: state.jdFile,
        addResumeFiles,
        setJdFile,
        removeResumeFile,
        removeJdFile,
        candidates: state.candidates,
        screeningHistory: state.screeningHistory,
        lastAnalyzedAt: state.lastAnalyzedAt,
        isAnalyzing,
        analysisComplete,
        analysisError,
        isDemoMode,
        analysisSource,
        analyzeCandidates,
        loadDemoData,
        resetScreening,
        clearCandidates,
      }}
    >
      {children}
    </ScreeningContext.Provider>
  );
}

export function useScreening() {
  const ctx = useContext(ScreeningContext);
  if (!ctx) throw new Error("useScreening must be used within ScreeningProvider");
  return ctx;
}
