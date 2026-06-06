import { useCallback, useState } from "react";
import { Upload, FileText } from "lucide-react";

export default function UploadDropzone({
  onFilesAdded,
  accept = ".pdf,.doc,.docx",
  multiple = true,
  label = "Drag & drop files here",
  sublabel = "or click to browse",
  icon: Icon = Upload,
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files?.length) {
        onFilesAdded(e.dataTransfer.files);
      }
    },
    [onFilesAdded]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleChange = (e) => {
    if (e.target.files?.length) {
      onFilesAdded(e.target.files);
      e.target.value = "";
    }
  };

  return (
    <label
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`relative flex flex-col items-center justify-center w-full min-h-[180px] rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
        isDragging
          ? "border-cyan-400 bg-cyan-500/10 scale-[1.01] shadow-lg shadow-cyan-500/10"
          : "border-white/15 hover:border-electric-500/50 hover:bg-white/5 light:border-slate-300 light:hover:border-electric-500 light:hover:bg-slate-50"
      }`}
    >
      <input
        type="file"
        className="sr-only"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
      />
      <div
        className={`p-4 rounded-2xl mb-4 transition-all duration-300 ${
          isDragging ? "bg-cyan-500/20" : "glass"
        }`}
      >
        <Icon className={`w-8 h-8 ${isDragging ? "text-cyan-400" : "text-slate-400"}`} />
      </div>
      <p className="text-sm font-semibold mb-1">{label}</p>
      <p className="text-xs text-slate-500">{sublabel}</p>
      <p className="text-xs text-slate-600 mt-2">PDF, DOC, DOCX only</p>
    </label>
  );
}

export function TextPasteArea({ value, onChange, placeholder, rows = 8 }) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-2xl glass px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-electric-500/50 placeholder:text-slate-500 scrollbar-thin light:bg-white light:text-slate-900"
      />
      <FileText className="absolute top-3 right-3 w-4 h-4 text-slate-600 pointer-events-none" />
    </div>
  );
}
