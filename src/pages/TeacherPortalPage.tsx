import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TeacherDashboard } from '@/components/TeacherDashboard';
import { DemoBanner } from '@/components/DemoBanner';

const tools = [
  {
    name: 'AI Lesson Planner',
    description: 'Structured, NaCCA-aligned lesson plans with objectives, activities and timing.',
  },
  {
    name: 'Teaching Material Generator',
    description: 'Notes, worksheets and handouts tailored to your topic and class level.',
  },
  {
    name: 'Assessment Generator',
    description: 'Quizzes, tests and exams with ready-made mark schemes.',
  },
  {
    name: 'Question Bank',
    description: 'A growing library of curriculum-mapped questions, including BECE and WASSCE styles.',
  },
  {
    name: 'Presentation Creator',
    description: 'Clean, classroom-ready slides generated from your lesson content.',
  },
  {
    name: 'Curriculum Library',
    description: 'Browse the full curriculum and jump straight to any strand or sub-strand.',
  },
];

const benefits = [
  'Cut lesson preparation from hours to minutes',
  'Keep every resource aligned to the NaCCA curriculum',
  'Build consistent assessments across your department',
  'Save and reuse your best materials every term',
];

export function TeacherPortalPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan">
              FOR TEACHERS
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Teach with Confidence.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-navy-200">
              Spend less time preparing and more time inspiring. NOVAKORA EDU gives you
              intelligent tools to create professional lesson plans, teaching materials and
              assessments — in minutes, not evenings.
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
                Create Free Account
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/students"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                I'm a Student
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="pointer-events-none select-none">
              <TeacherDashboard preview embedded />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl">
              Your Complete Teaching Toolkit
            </h2>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">
              Every tool below is being built into the NOVAKORA EDU teacher portal. This page
              presents the planned experience — tools are not yet live.
            </p>
            <div className="mt-5 flex justify-center">
              <DemoBanner label="Planned tools" />
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t, i) => (
              <div
                key={t.name}
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-display text-xs font-bold text-royal-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-navy-800">{t.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 lg:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl">
              Full Teacher Dashboard Preview
            </h2>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">
              A look at the workspace where lesson plans, materials, assessments and saved
              resources come together.
            </p>
          </div>
          <div className="mt-10">
            <TeacherDashboard />
          </div>
        </div>
      </section>
    </>
  );
}
