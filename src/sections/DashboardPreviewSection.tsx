import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, BookOpen, MonitorPlay } from 'lucide-react';
import { TeacherDashboard } from '@/components/TeacherDashboard';
import { StudentDashboard } from '@/components/StudentDashboard';
import { DemoBanner } from '@/components/DemoBanner';

export function DashboardPreviewSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">
            Inside the platform
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            A Dashboard for Every Journey.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Purpose-built workspaces for teachers and students. The previews below use sample
            demonstration data.
          </p>
          <div className="mt-5 flex justify-center">
            <DemoBanner label="Dashboard previews" />
          </div>
        </div>

        <div className="mt-12 space-y-16 lg:space-y-24">
          <div>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-royal text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-800">
                    Teacher Dashboard
                  </h3>
                  <p className="text-xs text-navy-400">
                    Planning, materials and assessments in one workspace
                  </p>
                </div>
              </div>
              <Link
                to="/teachers"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-royal-600 hover:text-royal-700"
              >
                Open teacher portal
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="pointer-events-none select-none">
              <TeacherDashboard preview />
            </div>
          </div>

          <div>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-royal-500 text-white">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-800">
                    Student Dashboard
                  </h3>
                  <p className="text-xs text-navy-400">
                    Lessons, practice and progress — motivation built in
                  </p>
                </div>
              </div>
              <Link
                to="/students"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-violet-600 hover:text-violet-700"
              >
                Open student portal
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="pointer-events-none select-none">
              <StudentDashboard preview />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-navy-400">
            <MonitorPlay className="h-4 w-4 text-royal-400" />
            Interactive portal experiences are available on the teacher and student pages.
          </div>
        </div>
      </div>
    </section>
  );
}
