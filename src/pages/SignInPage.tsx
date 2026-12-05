import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

type AuthMode = 'signin' | 'signup';
type UserRole = 'teacher' | 'student';

function getAuthMessage(message: string) {
  if (message.toLowerCase().includes('invalid login credentials')) {
    return 'That email or password is not correct. Please try again.';
  }
  if (message.toLowerCase().includes('user already registered')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (message.toLowerCase().includes('password')) {
    return 'Please use a password with at least 8 characters.';
  }
  return 'Something went wrong while connecting your account. Please try again.';
}

export function SignInPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { session, loading: authLoading } = useAuth();
  const [mode, setMode] = useState<AuthMode>(
    params.get('mode') === 'signup' ? 'signup' : 'signin'
  );
  const [role, setRole] = useState<UserRole>('teacher');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!authLoading && session) {
      navigate('/dashboard', { replace: true });
    }
  }, [authLoading, navigate, session]);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setNotice('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');

    try {
      if (mode === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              role,
            },
          },
        });

        if (signUpError) throw signUpError;
        if (data.session) {
          navigate('/dashboard', { replace: true });
        } else {
          setNotice('Your account was created. Check your email to confirm your account, then sign in.');
          setMode('signin');
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (signInError) throw signInError;
        if (data.session) {
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (authError) {
      setError(getAuthMessage(authError instanceof Error ? authError.message : 'Authentication failed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)]">
      <div className="relative hidden w-1/2 overflow-hidden bg-navy-800 lg:block">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/">
            <Logo onDark />
          </Link>
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white">
              Intelligent Teaching.
              <br />
              Limitless Learning.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-200">
              Join NOVAKORA EDU to access intelligent teaching tools, interactive lessons and
              personalised academic support.
            </p>
          </div>
          <p className="text-xs text-navy-400">
            © {new Date().getFullYear()} NOVAKORA. All rights reserved.
          </p>
        </div>
      </div>

      <div className="flex w-full items-center justify-center bg-white px-5 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div className="mb-8 grid grid-cols-2 rounded-xl bg-navy-50 p-1">
            {(['signin', 'signup'] as const).map((nextMode) => (
              <button
                key={nextMode}
                type="button"
                onClick={() => switchMode(nextMode)}
                className={cn(
                  'rounded-lg py-2.5 text-sm font-semibold transition-all',
                  mode === nextMode ? 'bg-white text-navy-800 shadow-soft' : 'text-navy-500 hover:text-navy-700'
                )}
              >
                {nextMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy-800">
            {mode === 'signup' ? 'Create your account' : 'Sign in to your account'}
          </h1>
          <p className="mt-2 text-sm text-navy-500">
            {mode === 'signup'
              ? 'Choose how you will use NOVAKORA EDU.'
              : 'Welcome back — enter your details below.'}
          </p>

          {notice && (
            <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800">
              {notice}
            </p>
          )}
          {error && (
            <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700">
              {error}
            </p>
          )}

          {mode === 'signup' && (
            <div className="mt-5 grid grid-cols-2 gap-3">
              {(['teacher', 'student'] as const).map((nextRole) => (
                <button
                  key={nextRole}
                  type="button"
                  onClick={() => setRole(nextRole)}
                  aria-pressed={role === nextRole}
                  className={cn(
                    'rounded-xl border p-4 text-left transition-all',
                    role === nextRole
                      ? 'border-royal-400 bg-royal-50/60 ring-2 ring-royal-100'
                      : 'border-navy-200 hover:border-royal-200'
                  )}
                >
                  <p className="text-sm font-bold capitalize text-navy-800">I'm a {nextRole}</p>
                  <p className="mt-0.5 text-[11px] text-navy-500">
                    {nextRole === 'teacher' ? 'Create lessons & assessments' : 'Learn & track progress'}
                  </p>
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="name" className="text-xs font-semibold text-navy-700">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Ama Mensah"
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-xs font-semibold text-navy-700">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-xs font-semibold text-navy-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-gradient-royal py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Please wait…' : mode === 'signup' ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-navy-400">
            Your account is securely handled by Supabase Auth. After signing in, you will be taken to your dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
