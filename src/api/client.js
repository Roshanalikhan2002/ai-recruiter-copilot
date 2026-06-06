/** API base URL — configure in .env as VITE_API_URL */
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

/**
 * Check if the FastAPI backend is reachable.
 * @returns {Promise<boolean>}
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_URL}/health`, { method: "GET" });
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}
