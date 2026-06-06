import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../utils/storage";

const DEFAULT_SETTINGS = {
  modelProvider: "openai",
  modelName: "gpt-4o",
  biasSafe: true,
  weights: { skills: 40, experience: 30, education: 15, keywords: 15 },
};

export const MODEL_OPTIONS = {
  local: ["llama-3.1-8b", "mistral-7b", "phi-3-mini"],
  huggingface: ["meta-llama/Llama-3.1-8B", "mistralai/Mistral-7B", "google/gemma-2-9b"],
  openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo"],
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  const updateSettings = useCallback((partial) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const setModelProvider = useCallback((provider) => {
    setSettings((prev) => ({
      ...prev,
      modelProvider: provider,
      modelName: MODEL_OPTIONS[provider][0],
    }));
  }, []);

  const setWeight = useCallback((key, value) => {
    setSettings((prev) => ({
      ...prev,
      weights: { ...prev.weights, [key]: Number(value) },
    }));
  }, []);

  const saveSettings = useCallback(() => {
    // TODO: POST /api/settings
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  }, [settings]);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        setModelProvider,
        setWeight,
        saveSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
