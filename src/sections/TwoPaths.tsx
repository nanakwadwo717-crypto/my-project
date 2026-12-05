import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  FileText,
  ClipboardList,
  HelpCircle,
  Presentation,
  Library,
  GraduationCap,
  BookOpen,
  MessagesSquare,
  PenLine,
  FileCheck2,
  NotebookPen,
  TrendingUp,
  ArrowRight,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const teacherFeatures = [
  { icon: CalendarCheck, label: 'AI Lesson Planner' },
  { icon: FileText, label: 'Teaching Material Generator' },
  { icon: ClipboardList, label: 'Assessment Generator' },
  { icon: HelpCircle, label: 'Question Bank' },
  { icon: Presentation, label: 'Presentation Creator' },
  { icon: Library, label: 'Curriculum Resources' },
];

const studentFeatures = [
  { icon: BookOpen, label: 'Interactive Lessons' },
  { icon: MessagesSquare, label: 'AI Learning Tutor' },
  { icon: PenLine, label: 'Practice Questions' },
  { icon: FileCheck2, label: 'Mock Examinations' },
  { icon: NotebookPen, label: 'Study Notes' },
  { icon: TrendingUp, label: 'Learning Progress' },
];

interface PathCardProps {
  variant: 'teacher' | 'student';
  heading: string;
  description: string;
  features: { icon: typeof BookOpen; label: string }[];
  cta: string;
  to: string;
}

function PathCard({ variant, heading, description, features, cta, to }: PathCardProps) {
  const isTeacher = variant === 'teacher';
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-3xl border p-8 transition-all hover:-translate-y-1 hover:shadow-lift lg:p-10',
        isTeacher
          ? 'border-royal-100 bg-gradient-royal-soft'
          : 'border-violet-100 bg-gradient-to-br from-violet-50 via-white to-royal-50'
      )}
    >
      <div
        className={cn(
          'absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40',
          isTeacher ? 'bg-royal-400' : 'bg-violet-400'
        )}
      />
      <div className="relative">
        <div
          className={cn(
            'inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-soft',
            isTeacher ? 'bg-gradient-royal' : 'bg-gradient-to-br from-violet-500 to-royal-500'
          )}
        >
          {isTeacher ? <GraduationCap className="h-6 w-6" /> : <BookOpen className="h-6 w-6" />}
        </div>
        <p
          className={cn(
            'mt-5 text-xs font-bold uppercase tracking-widest',
            isTeacher ? 'text-royal-600' : 'text-violet-600'
          )}
        >
          {isTeacher ? 'Teacher Experience' : 'Student Experience'}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
          {heading}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-500 sm:text-base">
          {description}
        </p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-sm font-medium text-navy-700">
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-soft',
                  isTeacher ? 'text-royal-600' : 'text-violet-600'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className={cn(
            'mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-soft transition-transform hover:scale-[1.03] active:scale-95',
            isTeacher ? 'bg-royal-600' : 'bg-violet-600'
          )}
        >
          {cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function TwoPaths() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">
            One platform, two journeys
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Two Paths. One Platform.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Purpose-built experiences for the teacher at the front of the room and the student
            learning at their own pace — connected by one intelligent ecosystem.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <PathCard
            variant="teacher"
            heading="Teach with Confidence."
            description="Spend less time preparing and more time inspiring. Use intelligent tools to create professional lesson plans, teaching materials and assessments."
            features={teacherFeatures}
            cta="Explore Teacher Portal"
            to="/teachers"
          />
          <PathCard
            variant="student"
            heading="Learn with Confidence."
            description="Take control of your learning journey with interactive lessons, personalised AI tutoring, practice exercises and academic progress tracking."
            features={studentFeatures}
            cta="Explore Student Portal"
            to="/students"
          />
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-navy-400">
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          Aligned with Ghana's NaCCA curriculum, including BECE and WASSCE preparation.
        </p>
      </div>
    </section>
  );
}
