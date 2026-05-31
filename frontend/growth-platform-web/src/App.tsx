import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import DiaryListPage from "./pages/diary/DiaryListPage";
import DiaryEditorPage from "./pages/diary/DiaryEditorPage";
import BlogListPage from "./pages/blog/BlogListPage";
import BlogEditorPage from "./pages/blog/BlogEditorPage";
import PublicBlogPage from "./pages/blog/PublicBlogPage";
import TimelinePage from "./pages/timeline/TimelinePage";
import AiChatPage from "./pages/ai/AiChatPage";
import SettingsPage from "./pages/settings/SettingsPage";
import BaziInputPage from "./pages/bazi/BaziInputPage";
import BaziResultPage from "./pages/bazi/BaziResultPage";
import BaziHistoryPage from "./pages/bazi/BaziHistoryPage";
import FortunePage from "./pages/bazi/FortunePage";
import AppLayout from "./components/layout/AppLayout";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated()) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/diaries" element={<DiaryListPage />} />
          <Route path="/diaries/new" element={<DiaryEditorPage />} />
          <Route path="/diaries/:id" element={<DiaryEditorPage />} />
          <Route path="/blogs" element={<BlogListPage />} />
          <Route path="/blogs/new" element={<BlogEditorPage />} />
          <Route path="/blogs/:id" element={<BlogEditorPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/ai" element={<AiChatPage />} />
          <Route path="/bazi" element={<BaziInputPage />} />
          <Route path="/bazi/result/:id" element={<BaziResultPage />} />
          <Route path="/bazi/history" element={<BaziHistoryPage />} />
          <Route path="/fortune" element={<FortunePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="/public/blogs/:slug" element={<PublicBlogPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
