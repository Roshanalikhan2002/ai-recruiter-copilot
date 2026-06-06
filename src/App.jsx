import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { SettingsProvider } from "./context/SettingsContext";
import { ScreeningProvider } from "./context/ScreeningContext";
import LandingPage from "./pages/LandingPage";
import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import NewScreeningPage from "./pages/NewScreeningPage";
import CandidatesPage from "./pages/CandidatesPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SettingsProvider>
          <ScreeningProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/app" element={<DashboardLayout />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="screening" element={<NewScreeningPage />} />
                  <Route path="candidates" element={<CandidatesPage />} />
                  <Route path="results" element={<Navigate to="/app/candidates" replace />} />
                  <Route path="reports" element={<ReportsPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </ScreeningProvider>
        </SettingsProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
