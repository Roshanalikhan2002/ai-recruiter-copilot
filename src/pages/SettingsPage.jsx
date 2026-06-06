import { Cpu, Shield, Sliders } from "lucide-react";
import Button from "../components/ui/Button";
import { useToast } from "../context/ToastContext";
import { useSettings, MODEL_OPTIONS } from "../context/SettingsContext";

export default function SettingsPage() {
  const { addToast } = useToast();
  const { settings, setModelProvider, setWeight, saveSettings, updateSettings } = useSettings();

  const handleSave = () => {
    saveSettings();
    addToast("Settings saved successfully", "success");
  };

  const totalWeight = Object.values(settings.weights).reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Settings</h1>
        <p className="text-slate-400 text-sm light:text-slate-500">
          Configure AI model, bias-safe mode, and ranking preferences.
        </p>
      </div>

      <section className="glass-strong rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <h2 className="font-semibold">AI Model</h2>
        </div>
        <p className="text-xs text-slate-500">Select the model used for resume analysis and ranking.</p>

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Model Provider</label>
          <select
            value={settings.modelProvider}
            onChange={(e) => setModelProvider(e.target.value)}
            className="w-full glass rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/50 light:bg-white light:text-slate-900"
          >
            <option value="local">Local Model</option>
            <option value="huggingface">Hugging Face Model</option>
            <option value="openai">OpenAI Model</option>
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Model Name</label>
          <select
            value={settings.modelName}
            onChange={(e) => updateSettings({ modelName: e.target.value })}
            className="w-full glass rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/50 light:bg-white light:text-slate-900"
          >
            {MODEL_OPTIONS[settings.modelProvider].map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-slate-500 glass rounded-lg px-3 py-2">
          {/* TODO: Fetch available models from GET /api/settings/models */}
          {settings.modelProvider === "local" &&
            "Runs on-device — no data leaves your machine. Best for privacy-sensitive hiring."}
          {settings.modelProvider === "huggingface" &&
            "Uses Hugging Face inference API — good balance of cost and quality."}
          {settings.modelProvider === "openai" &&
            "GPT-4o powered — highest accuracy for complex role matching."}
        </div>
      </section>

      <section className="glass-strong rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/15">
              <Shield className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="font-semibold">Bias-Safe Mode</h2>
              <p className="text-xs text-slate-500 mt-1">
                Anonymizes names, photos, and demographic indicators during analysis.
              </p>
            </div>
          </div>
          <button
            onClick={() => updateSettings({ biasSafe: !settings.biasSafe })}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 shrink-0 ${
              settings.biasSafe ? "bg-emerald-500" : "bg-white/20"
            }`}
            role="switch"
            aria-checked={settings.biasSafe}
          >
            <span
              className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform duration-200 ${
                settings.biasSafe ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </section>

      <section className="glass-strong rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-purple-400" />
          <h2 className="font-semibold">Ranking Weights</h2>
        </div>
        <p className="text-xs text-slate-500">
          Adjust how much each factor influences the final match score. Total: {totalWeight}%
        </p>

        {[
          { key: "skills", label: "Skills" },
          { key: "experience", label: "Experience" },
          { key: "education", label: "Education" },
          { key: "keywords", label: "Keywords" },
        ].map(({ key, label }) => (
          <div key={key}>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">{label}</label>
              <span className="text-sm text-cyan-400 font-semibold">{settings.weights[key]}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.weights[key]}
              onChange={(e) => setWeight(key, e.target.value)}
              className="w-full h-2 rounded-full appearance-none bg-white/10 cursor-pointer accent-cyan-400"
            />
          </div>
        ))}

        {totalWeight !== 100 && (
          <p className="text-xs text-amber-400">Weights should total 100% for optimal ranking.</p>
        )}
      </section>

      <Button onClick={handleSave} className="w-full sm:w-auto">
        Save Settings
      </Button>
    </div>
  );
}
