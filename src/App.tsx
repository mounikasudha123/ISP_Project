import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { useAuth } from "./context/AuthContext";
import { AppShell } from "./components/AppShell";
import {
  AnalyticsPage,
  AuthPage,
  DashboardPage,
  HomePage,
  PracticePage,
  QuizPage,
  QuizRunnerPage,
  RoadmapsPage,
  SettingsPage,
  TopicPage,
} from "./pages";

function Protected({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="screen-loading"><span className="spinner" />Getting your workspace ready…</div>;
  return user ? children : <Navigate to="/auth" replace />;
}

export function App() {
  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/app" element={<Protected><AppShell /></Protected>}>
          <Route index element={<DashboardPage />} />
          <Route path="roadmaps" element={<RoadmapsPage />} />
          <Route path="roadmaps/:subjectId/:topicId" element={<TopicPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="quizzes" element={<QuizPage />} />
          <Route path="quizzes/:quizId" element={<QuizRunnerPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
