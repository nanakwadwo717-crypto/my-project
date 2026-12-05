import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, Lock, ShieldCheck, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CLASS_CODES, CLASS_NAMES, getStudentSession, setStudentSession } from '@/lib/studentSession';

export function StudentLoginPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [classCode, setClassCode] = useState('001');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (getStudentSession()) {
    return <Navigate to="/student-dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    const { data, error: rpcError } = await supabase.rpc('student_login', {
      p_name: name.trim(),
      p_class_code: classCode,
      p_password: password.trim(),
    });

    if (!rpcError && Array.isArray(data) && data.length > 0) {
      const match = data[0];
      setStudentSession({ id: match.id, name: match.name, classCode: match.class_code });
      navigate('/student-dashboard', { replace: true });
      return;
    }

    if (rpcError) {
      setError('Something went wrong. Please check the internet and try again.');
    } else {
      setError('Wrong Name, Class Code or Password, try again');
    }
    setSubmitting(false);
  };

  return (
    <div className="relative flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden bg-gradient-hero px-5 py-12">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/30 blur-3xl" />

      <div className="relative w-full max-w-lg">
        <div className="mb-8 text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-400 shadow-lift">
            <GraduationCap className="h-9 w-9 text-navy-800" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white">
            Student Login
          </h1>
          <p className="mt-2 text-sm font-medium text-navy-200">
            Welcome back, superstar! Enter your details to start learning.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-lift sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="kid-name" className="flex items-center gap-2 text-sm font-bold text-navy-800">
                <User className="h-4 w-4 text-royal-600" />
                My Name
              </label>
              <input
                id="kid-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Example: Gilbert"
                autoComplete="off"
                className="mt-2 w-full rounded-2xl border-2 border-navy-200 px-5 py-4 text-base font-semibold outline-none transition-colors placeholder:font-normal placeholder:text-navy-300 focus:border-royal-400 focus:ring-4 focus:ring-royal-100"
              />
            </div>

            <div>
              <label htmlFor="kid-class" className="flex items-center gap-2 text-sm font-bold text-navy-800">
                <BookOpen className="h-4 w-4 text-royal-600" />
                My Class Code
              </label>
              <select
                id="kid-class"
                required
                value={classCode}
                onChange={(event) => setClassCode(event.target.value)}
                className="mt-2 w-full appearance-none rounded-2xl border-2 border-navy-200 bg-white px-5 py-4 text-base font-semibold text-navy-800 outline-none transition-colors focus:border-royal-400 focus:ring-4 focus:ring-royal-100"
              >
                {CLASS_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code} — {CLASS_NAMES[code]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="kid-password" className="flex items-center gap-2 text-sm font-bold text-navy-800">
                <Lock className="h-4 w-4 text-royal-600" />
                My Password
              </label>
              <input
                id="kid-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Example: 1234"
                autoComplete="off"
                className="mt-2 w-full rounded-2xl border-2 border-navy-200 px-5 py-4 text-base font-semibold outline-none transition-colors placeholder:font-normal placeholder:text-navy-300 focus:border-royal-400 focus:ring-4 focus:ring-royal-100"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-2xl border-2 border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-amber-400 py-4 font-display text-lg font-extrabold text-navy-800 shadow-lift transition-transform hover:scale-[1.02] hover:bg-amber-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Checking…' : 'Login'}
            </button>
          </form>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-navy-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Ask your teacher for your class code and password.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-navy-300">
          <Link to="/" className="font-semibold text-white underline-offset-4 hover:underline">
            Back to NOVAKORA EDU home
          </Link>
        </p>
      </div>
    </div>
  );
}
