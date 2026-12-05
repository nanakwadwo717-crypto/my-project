import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { StudentDashboard } from '@/components/StudentDashboard';
import { DemoBanner } from '@/components/DemoBanner';

const features = [
  {
    name: 'Interactive Lessons',
    description: 'Learn by doing with lessons that respond to you, not just slides to read.',
  },
  {
    name: 'AI Learning Tutor',
    description: 'Stuck at 9pm before a test? Get patient, step-by-step explanations anytime.',
  },
  {
    name: 'Practice Questions',
    description: 'Instant-feedback practice matched to your level and your syllabus.',
  },
  {
    name: 'Mock Examinations',
    description: 'BECE and WASSCE-style mocks that make the real exam feel familiar.',
  },
  {
    name: 'Study Notes',
    description: 'Concise, exam-focused notes you can actually revise from.',
  },
  {
    name: 'Learning Progress',
    description: 'Watch your streaks, scores and confidence grow week after week.',
  },
];

const benefits = [
  'Learn at your own pace, on any device',
  'Practise with questions in BECE and WASSCE styles',
  'Get unstuck fast with a personal AI tutor',
  'See exactly where you are improving',
];

export function StudentPortalPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan">
              FOR STUDENTS
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Learn with Confidence.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-navy-200">
              Take control of your learning journey with interactive lessons, personalised AI
              tutoring, practice exercises and academic progress tracking — all in one place.
            </p>
            <ul className="mt-6 space-y-2.5">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-navy-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/signin?mode=signup"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-800 transition-transform hover:scale-[1.02] active:scale-95"
              >
                Start Learning Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/teachers"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                I'm a Teacher
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="pointer-events-none select-none">
              <StudentDashboard preview embedded />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl">
              Everything You Need to Succeed
            </h2>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">
              The student portal brings your lessons, practice and progress together. This page
              presents the planned experience — features are not yet live.
            </p>
            <div className="mt-5 flex justify-center">
              <DemoBanner label="Planned features" />
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.name}
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-display text-xs font-bold text-violet-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-navy-800">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 lg:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl">
              Full Student Dashboard Preview
            </h2>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">
              Lessons, streaks, practice and progress — your whole learning journey in one
              friendly workspace.
            </p>
          </div>
          <div className="mt-10">
            <StudentDashboard />
          </div>
        </div>
      </section>
    </>
  );
}
