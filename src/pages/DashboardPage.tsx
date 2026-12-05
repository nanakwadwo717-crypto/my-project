import { useState } from 'react';
import { LogOut, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DemoBanner } from '@/components/DemoBanner';
import { StudentDashboard } from '@/components/StudentDashboard';
import { TeacherDashboard } from '@/components/TeacherDashboard';
import { useAuth } from '@/lib/auth';

export function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const role = user?.user_metadata?.role === 'student' ? 'student' : 'teacher';
  const displayName = user?.user_metadata?.full_name?.split(' ')[0] ?? 'there';

  const handleSignOut = async () => {
    setSigningOut(true);
    setError('');
    try {
      await signOut();
      navigate('/signin', { replace: true });
    } catch {
      setError('We could not sign you out. Please try again.');
      setSigningOut(false);
    }
  };

  return (
    <section className="bg-navy-50/60 py-8 sm:py-12">
      <div className="container-site">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-xl font-extrabold text-navy-800 sm:text-2xl">
                Welcome, {displayName}.
              </h1>
              <DemoBanner label="Preview workspace" />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-navy-500">
              <Mail className="h-3.5 w-3.5 text-royal-500" />
              {user?.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            disabled={signingOut}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:border-royal-300 hover:text-royal-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
        {error && (
          <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {role === 'student' ? <StudentDashboard embedded /> : <TeacherDashboard embedded />}
      </div>
    </section>
  );
}
