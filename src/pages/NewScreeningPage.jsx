import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, FileText, Play, AlertCircle } from "lucide-react";
import Button from "../components/ui/Button";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import DemoFallbackBadge from "../components/ui/DemoFallbackBadge";
import UploadDropzone, { TextPasteArea } from "../components/screening/UploadDropzone";
import FileCard from "../components/screening/FileCard";
import ProgressIndicator from "../components/screening/ProgressIndicator";
import { useScreening } from "../context/ScreeningContext";
import { useToast } from "../context/ToastContext";
import { partitionFiles, RESUME_ACCEPT } from "../utils/fileValidation";

export default function NewScreeningPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    jobDescription,
    setJobDescription,
    resumeFiles,
    jdFile,
    addResumeFiles,
    setJdFile,
    removeResumeFile,
    removeJdFile,
    isAnalyzing,
    analysisComplete,
    analysisError,
    analysisSource,
    isDemoMode,
    analyzeCandidates,
    loadDemoData,
  } = useScreening();

  const [progress, setProgress] = useState(0);
  const [fileToRemove, setFileToRemove] = useState(null);

  useEffect(() => {
    if (!isAnalyzing) {
      setProgress(analysisComplete ? 100 : 0);
      return;
    }
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => (p >= 95 ? p : p + Math.random() * 12));
    }, 400);
    return () => clearInterval(interval);
  }, [isAnalyzing, analysisComplete]);

  useEffect(() => {
    if (analysisComplete && analysisSource === "api") {
      addToast("Candidates analyzed successfully.", "success");
      const timer = setTimeout(() => navigate("/app/candidates"), 1200);
      return () => clearTimeout(timer);
    }
  }, [analysisComplete, analysisSource, navigate, addToast]);

  const canAnalyze =
    (jobDescription.trim().length > 0 || jdFile) && resumeFiles.length > 0;

  const handleFiles = (files, { isJd = false } = {}) => {
    const { valid, invalid } = partitionFiles(files);
    invalid.forEach(({ file, reason }) =>
      addToast(`${file.name}: ${reason}`, "error"),
    );
    if (valid.length === 0) return;

    if (isJd) {
      setJdFile(valid[0]);
      addToast("Job description file added", "info");
    } else {
      const count = addResumeFiles(valid);
      addToast(`${count} resume${count > 1 ? "s" : ""} added`, "success");
    }
  };

  const handleAnalyze = async () => {
    if (!canAnalyze) {
      addToast("Please add a job description and at least one resume.", "warning");
      return;
    }
    const result = await analyzeCandidates();
    if (result.source === "error") {
      addToast(result.error || analysisError || "Analysis failed.", "error");
    }
  };

  const handleLoadDemo = () => {
    loadDemoData();
    addToast("Demo data loaded successfully.", "success");
    setTimeout(() => navigate("/app/candidates"), 800);
  };

  const confirmRemove = () => {
    if (!fileToRemove) return;
    if (fileToRemove.type === "jd") {
      removeJdFile();
      addToast("Job description file removed", "info");
    } else {
      removeResumeFile(fileToRemove.id);
      addToast("Resume removed", "info");
    }
    setFileToRemove(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h1 className="text-2xl sm:text-3xl font-bold">New Screening</h1>
            {isDemoMode && <DemoFallbackBadge />}
          </div>
          <p className="text-slate-400 text-sm light:text-slate-500">
            Upload a job description and resumes to start AI-powered candidate analysis.
          </p>
        </div>
        <Button variant="secondary" icon={Play} onClick={handleLoadDemo} className="shrink-0">
          Load Demo Data
        </Button>
      </div>

      {analysisError && !isAnalyzing && (
        <div className="glass rounded-xl px-4 py-3 flex items-start gap-3 border border-amber-500/20 bg-amber-500/5">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-300">Analysis could not complete</p>
            <p className="text-xs text-slate-400 mt-1">{analysisError}</p>
            <p className="text-xs text-slate-500 mt-1">Your job description and uploaded files are preserved.</p>
          </div>
        </div>
      )}

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h2 className="font-semibold">Job Description</h2>
        </div>
        <p className="text-xs text-slate-500">Paste your job description or upload a file below.</p>

        <TextPasteArea
          value={jobDescription}
          onChange={setJobDescription}
          placeholder="Paste the full job description here — include required skills, experience level, and responsibilities for best results..."
        />

        <UploadDropzone
          onFilesAdded={(files) => handleFiles(files, { isJd: true })}
          accept={RESUME_ACCEPT}
          multiple={false}
          label="Or upload job description file"
          sublabel="Single file — PDF, DOC, or DOCX"
        />

        {jdFile && (
          <FileCard
            file={jdFile}
            onRemove={() =>
              setFileToRemove({ type: "jd", id: jdFile.id, name: jdFile.name })
            }
          />
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold">Candidate Resumes</h2>
          </div>
          {resumeFiles.length > 0 && (
            <span className="text-xs text-slate-500">{resumeFiles.length} file(s) uploaded</span>
          )}
        </div>

        <UploadDropzone
          onFilesAdded={(files) => handleFiles(files)}
          accept={RESUME_ACCEPT}
          label="Drag & drop resumes here"
          sublabel="Upload multiple candidate resumes at once"
        />

        {resumeFiles.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-3">
            {resumeFiles.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onRemove={() => setFileToRemove({ type: "resume", id: file.id, name: file.name })}
              />
            ))}
          </div>
        )}
      </section>

      {(isAnalyzing || analysisComplete) && (
        <ProgressIndicator progress={Math.min(progress, 100)} isComplete={analysisComplete} />
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          onClick={handleAnalyze}
          loading={isAnalyzing}
          disabled={isAnalyzing || !canAnalyze}
          icon={Sparkles}
          size="lg"
          className="flex-1 sm:flex-none"
        >
          {isAnalyzing ? "Analyzing..." : "Analyze Candidates"}
        </Button>
        {!canAnalyze && !isAnalyzing && (
          <p className="text-xs text-slate-500 self-center">
            Add a job description (paste or upload) and at least one resume to continue.
          </p>
        )}
      </div>

      <ConfirmDialog
        isOpen={!!fileToRemove}
        onClose={() => setFileToRemove(null)}
        onConfirm={confirmRemove}
        title="Remove file?"
        message={`Are you sure you want to remove "${fileToRemove?.name}"?`}
        confirmLabel="Remove"
      />
    </div>
  );
}
