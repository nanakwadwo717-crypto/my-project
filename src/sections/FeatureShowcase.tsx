import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  FileText,
  ClipboardList,
  MessagesSquare,
  MonitorPlay,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: CalendarCheck,
    title: 'AI Lesson Planning',
    description:
      'Generate structured, curriculum-aligned lesson plans in minutes — complete with objectives, activities and timing.',
    tint: 'bg-royal-50 text-royal-600',
  },
  {
    icon: FileText,
    title: 'Intelligent Teaching Materials',
    description:
      'Create notes, worksheets and handouts tailored to your class level and topic in a single click.',
    tint: 'bg-violet-50 text-violet-600',
  },
  {
    icon: ClipboardList,
    title: 'Assessment Creation',
    description:
      'Build quizzes, tests and full exams with automatic mark schemes ready to print or assign online.',
    tint: 'bg-cyan/10 text-cyan',
  },
  {
    icon: MessagesSquare,
    title: 'Personalised AI Tutoring',
    description:
      'A patient study companion that explains difficult concepts step by step, at any hour of the day.',
    tint: 'bg-royal-50 text-royal-600',
  },
  {
    icon: MonitorPlay,
    title: 'Interactive Learning',
    description:
      'Engaging lessons, instant-feedback practice and visual explanations that make abstract ideas click.',
    tint: 'bg-violet-50 text-violet-600',
  },
  {
    icon: TrendingUp,
    title: 'Academic Performance Tracking',
    description:
      'Clear progress dashboards show strengths, gaps and growth over time for students and teachers alike.',
    tint: 'bg-cyan/10 text-cyan',
  },
];

export function FeatureShowcase() {
  return (
    <section id="features" className="bg-navy-50/60 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">Features</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Everything Education Needs. All in One Place.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            From Sunday-night lesson planning to exam-day confidence, NOVAKORA EDU covers the
            full teaching and learning cycle.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description, tint }) => (
            <div
              key={title}
              className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${tint} transition-transform group-hover:scale-110`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy-800">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/teachers"
            className="inline-flex items-center gap-2 text-sm font-bold text-royal-600 transition-colors hover:text-royal-700"
          >
            See the tools in action
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
