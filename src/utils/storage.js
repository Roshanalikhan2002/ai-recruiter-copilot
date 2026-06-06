/** Safe localStorage read/write helpers — swap for API calls when backend is ready */

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Failed to save ${key}:`, err);
  }
}

export const STORAGE_KEYS = {
  SCREENING: "arc_screening",
  SETTINGS: "arc_settings",
  THEME: "theme",
};
