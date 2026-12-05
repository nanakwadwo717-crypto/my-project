import { useEffect, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { TeacherPortalPage } from '@/pages/TeacherPortalPage';
import { StudentPortalPage } from '@/pages/StudentPortalPage';
import { SignInPage } from '@/pages/SignInPage';
import { StudentLoginPage } from '@/pages/StudentLoginPage';
import { KidDashboardPage } from '@/pages/KidDashboardPage';
import { TeacherWorkspacePage } from '@/pages/TeacherWorkspacePage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AuthProvider } from '@/components/AuthProvider';
import { useAuth } from '@/lib/auth';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-navy-50/60">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-royal-200 border-t-royal-600" />
      </div>
    );
  }

  return session ? children : <Navigate to="/signin" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollManager />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/teachers" element={<TeacherPortalPage />} />
              <Route path="/students" element={<StudentPortalPage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/students-login" element={<StudentLoginPage />} />
              <Route path="/student-dashboard" element={<KidDashboardPage />} />
              <Route path="/teacher-portal" element={<TeacherWorkspacePage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
