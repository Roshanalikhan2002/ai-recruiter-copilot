import { FileText, X } from "lucide-react";

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileCard({ file, onRemove }) {
  return (
    <div className="glass rounded-xl p-3 flex items-center gap-3 group hover:bg-white/10 transition-all duration-200 animate-slide-up">
      <div className="w-10 h-10 rounded-lg bg-electric-500/15 flex items-center justify-center shrink-0">
        <FileText className="w-5 h-5 text-electric-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{file.name}</p>
        <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
      </div>
      {onRemove && (
        <button
          onClick={() => onRemove(file.id)}
          className="p-1.5 rounded-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-all"
          aria-label={`Remove ${file.name}`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
