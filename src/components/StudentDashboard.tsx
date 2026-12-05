import { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  BookOpen,
  MessagesSquare,
  PenLine,
  FileCheck2,
  FolderOpen,
  TrendingUp,
  Settings,
  Menu,
  X,
  Play,
  Flame,
  Clock,
  Award,
  ChevronRight,
  CalendarClock,
} from 'lucide-react';
import { DemoBanner } from '@/components/DemoBanner';
import { cn } from '@/lib/utils';

type StudentPage =
  | 'Dashboard'
  | 'Explore Subjects'
  | 'My Courses'
  | 'AI Tutor'
  | 'Practice Questions'
  | 'Mock Examinations'
  | 'Study Materials'
  | 'My Progress'
  | 'Settings';

const navItems: { icon: typeof LayoutDashboard; label: StudentPage }[] = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Compass, label: 'Explore Subjects' },
  { icon: BookOpen, label: 'My Courses' },
  { icon: MessagesSquare, label: 'AI Tutor' },
  { icon: PenLine, label: 'Practice Questions' },
  { icon: FileCheck2, label: 'Mock Examinations' },
  { icon: FolderOpen, label: 'Study Materials' },
  { icon: TrendingUp, label: 'My Progress' },
  { icon: Settings, label: 'Settings' },
];

const stats = [
  { icon: Clock, label: 'Learning Hours', value: '36.5', sub: 'this term', tint: 'bg-royal-50 text-royal-600' },
  { icon: BookOpen, label: 'Completed Lessons', value: '48', sub: 'of 60 planned', tint: 'bg-violet-50 text-violet-600' },
  { icon: Award, label: 'Quiz Performance', value: '82%', sub: 'average score', tint: 'bg-cyan/10 text-cyan' },
  { icon: Flame, label: 'Learning Streak', value: '12 days', sub: 'keep it going!', tint: 'bg-amber-50 text-amber-600' },
];

const continueLearning = [
  { subject: 'Mathematics', topic: 'Linear Equations', progress: 72, lessons: 'Lesson 6 of 8', tint: 'from-royal-500 to-royal-600' },
  { subject: 'Integrated Science', topic: 'Ecosystems & Food Chains', progress: 45, lessons: 'Lesson 3 of 7', tint: 'from-emerald-500 to-emerald-600' },
  { subject: 'English Language', topic: 'Comprehension Skills', progress: 88, lessons: 'Lesson 7 of 8', tint: 'from-violet-500 to-violet-600' },
];

const recommended = [
  { name: 'Physics', reason: 'Pairs well with your Maths strengths', icon: '⚛️', tint: 'bg-royal-50' },
  { name: 'Chemistry', reason: 'Popular with BECE candidates', icon: '🧪', tint: 'bg-violet-50' },
  { name: 'Economics', reason: 'New in your elective track', icon: '📈', tint: 'bg-cyan/10' },
];

const recentActivity = [
  { text: 'Scored 9/10 on "Fractions — Quick Quiz"', time: 'Today', tone: 'text-emerald-600' },
  { text: 'Completed lesson "Solving Linear Equations"', time: 'Yesterday', tone: 'text-royal-600' },
  { text: 'AI Tutor session: "Photosynthesis explained simply"', time: '2 days ago', tone: 'text-violet-600' },
  { text: 'Earned the "7-Day Streak" badge', time: 'Last week', tone: 'text-amber-600' },
];

const upcoming = [
  { title: 'Mock Exam: Mathematics (BECE style)', due: 'Friday', icon: FileCheck2 },
  { title: 'Practice set: Integrated Science — Ecosystems', due: 'Saturday', icon: PenLine },
  { title: 'Practice set: English — Comprehension', due: 'Monday', icon: PenLine },
];

/* simple SVG line chart */
function ProgressChart() {
  const points = [30, 42, 38, 55, 62, 58, 71, 78, 74, 85];
  const max = 100;
  const w = 300;
  const h = 90;
  const step = w / (points.length - 1);
  const coords = points.map((p, i) => `${i * step},${h - (p / max) * h}`).join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none" role="img" aria-label="Quiz scores trending upward over the last ten quizzes">
      <defs>
        <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${coords} ${w},${h}`} fill="url(#chart-fill)" />
      <polyline points={coords} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={i * step} cy={h - (p / max) * h} r="3" fill="#fff" stroke="#2563EB" strokeWidth="2" />
      ))}
    </svg>
  );
}

const studentPageDetails: Record<Exclude<StudentPage, 'Dashboard'>, string> = {
  'Explore Subjects': 'Discover basic-school subjects and find your next learning goal.',
  'My Courses': 'Continue the lessons you have started and keep your learning moving.',
  'AI Tutor': 'Ask for a clear, patient explanation whenever you get stuck.',
  'Practice Questions': 'Build confidence with short practice sets and instant feedback.',
  'Mock Examinations': 'Prepare for BECE-style assessments in a focused environment.',
  'Study Materials': 'Keep your notes, revision guides and saved resources together.',
  'My Progress': 'See your learning hours, scores, streaks and completed lessons.',
  Settings: 'Manage your learner profile and study preferences.',
};

function StudentPageContent({ page }: { page: Exclude<StudentPage, 'Dashboard'> }) {
  const [notice, setNotice] = useState('');
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(`${page} is ready. Your learning activity will appear here as you use the workspace.`);
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-royal-50 p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-violet-600">Student workspace</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-800">{page}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">{studentPageDetails[page]}</p>
      </div>

      {page === 'Explore Subjects' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['Mathematics', 'English Language', 'Integrated Science', 'Social Studies', 'Computing', 'French'].map((subject) => (
            <button key={subject} type="button" onClick={() => setNotice(`${subject} selected.`)} className="rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lift">
              <BookOpen className="h-5 w-5 text-violet-600" />
              <p className="mt-3 text-sm font-bold text-navy-800">{subject}</p>
              <p className="mt-1 text-xs text-navy-400">Explore lessons and practice</p>
            </button>
          ))}
        </div>
      )}

      {page === 'My Courses' && (
        <div className="space-y-3">
          {['Mathematics · Linear Equations', 'Integrated Science · Ecosystems', 'English · Comprehension Skills'].map((course) => (
            <button key={course} type="button" onClick={() => setNotice(`${course} selected.`)} className="flex w-full items-center justify-between rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-soft hover:border-violet-200">
              <span><p className="text-sm font-bold text-navy-800">{course}</p><p className="mt-1 text-xs text-navy-400">Continue learning</p></span><ChevronRight className="h-4 w-4 text-violet-500" />
            </button>
          ))}
        </div>
      )}

      {page === 'AI Tutor' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-3"><MessagesSquare className="h-5 w-5 text-violet-600" /><h3 className="font-display text-base font-bold text-navy-800">Ask your AI tutor</h3></div>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block text-xs font-semibold text-navy-700">What would you like help with?<textarea required placeholder="Explain photosynthesis in a simple way..." className="mt-1.5 min-h-32 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm font-normal outline-none placeholder:text-navy-300 focus:border-violet-400 focus:ring-2 focus:ring-violet-100" /></label>
            <button type="submit" className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-95">Ask Tutor</button>
          </form>
        </div>
      )}

      {(page === 'Practice Questions' || page === 'Mock Examinations') && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">{page === 'Practice Questions' ? 'Choose a practice set' : 'Choose a mock examination'}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {['Mathematics', 'Integrated Science', 'English Language'].map((subject) => (
              <button key={subject} type="button" onClick={() => setNotice(`${subject} ${page.toLowerCase()} selected.`)} className="rounded-xl border border-navy-100 p-4 text-left hover:border-violet-200 hover:bg-violet-50"><p className="text-sm font-semibold text-navy-800">{subject}</p><p className="mt-1 text-xs text-navy-400">Start now</p></button>
            ))}
          </div>
        </div>
      )}

      {page === 'Study Materials' && (
        <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
          {['Fractions revision notes', 'Ecosystems study guide', 'English comprehension tips'].map((material) => (
            <button key={material} type="button" onClick={() => setNotice(`${material} selected.`)} className="flex w-full items-center justify-between border-b border-navy-100 px-5 py-4 text-left last:border-0 hover:bg-violet-50"><span className="text-sm font-semibold text-navy-800">{material}</span><span className="text-xs font-semibold text-violet-600">Open</span></button>
          ))}
        </div>
      )}

      {page === 'My Progress' && (
        <div className="grid gap-4 sm:grid-cols-3">
          {['82%', '48', '12 days'].map((value, index) => (
            <div key={value} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft"><TrendingUp className="h-5 w-5 text-violet-600" /><p className="mt-3 font-display text-2xl font-extrabold text-navy-800">{value}</p><p className="text-xs text-navy-400">{['Average quiz score', 'Completed lessons', 'Learning streak'][index]}</p></div>
          ))}
        </div>
      )}

      {page === 'Settings' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft"><h3 className="font-display text-base font-bold text-navy-800">Study settings</h3><form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold text-navy-700">Display name<input required placeholder="Kwame O." className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm font-normal outline-none placeholder:text-navy-300 focus:border-violet-400" /></label><label className="text-xs font-semibold text-navy-700">Year group<input required placeholder="Basic 8" className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm font-normal outline-none placeholder:text-navy-300 focus:border-violet-400" /></label><button type="submit" className="sm:col-span-2 w-fit rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white">Save Settings</button></form></div>
      )}

      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
    </div>
  );
}

interface StudentDashboardProps {
  preview?: boolean;
  embedded?: boolean;
}

export function StudentDashboard({ preview = false, embedded = false }: StudentDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(!preview);
  const [activeNav, setActiveNav] = useState<StudentPage>('Dashboard');

  return (
    <div
      className={cn(
        'flex overflow-hidden rounded-2xl border border-navy-100 bg-navy-50/50 shadow-lift',
        embedded ? 'h-full min-h-[600px]' : 'h-[640px]'
      )}
    >
      {/* sidebar */}
      <aside
        className={cn(
          'flex shrink-0 flex-col bg-navy-800 text-navy-200 transition-all duration-300',
          sidebarOpen ? 'w-60' : 'w-[72px]'
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          {sidebarOpen && (
            <span className="font-display text-sm font-extrabold tracking-tight text-white">
              NOVAKORA <span className="text-cyan">EDU</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-navy-300 hover:bg-white/10"
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        <nav className="mt-2 flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard navigation">
          {navItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveNav(label)}
              title={label}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors',
                activeNav === label
                  ? 'bg-violet-500/25 text-white'
                  : 'text-navy-300 hover:bg-white/5 hover:text-white'
              )}
            >
              <Icon className={cn('h-4 w-4 shrink-0', activeNav === label && 'text-cyan')} />
              {sidebarOpen && <span className="truncate">{label}</span>}
            </button>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-royal-500 text-xs font-bold text-white">
                KO
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">Kwame O.</p>
                <p className="text-[10px] text-navy-400">Year 8 · BECE track</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* main */}
      <div className="flex-1 overflow-y-auto">
        <div className="border-b border-navy-100 bg-white px-6 py-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-800">
                Ready to learn something new today?
              </h2>
              <p className="text-xs text-navy-400">You are on a 12-day streak — nice work!</p>
            </div>
            {preview && <DemoBanner label="Sample dashboard" />}
          </div>
        </div>

        {activeNav === 'Dashboard' ? (
          <div className="space-y-6 p-6 lg:p-8">
          {/* stats */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ icon: Icon, label, value, sub, tint }) => (
              <div key={label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', tint)}>
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 font-display text-2xl font-extrabold text-navy-800">{value}</p>
                <p className="text-xs font-medium text-navy-600">{label}</p>
                <p className="text-[11px] text-navy-400">{sub}</p>
              </div>
            ))}
          </div>

          {/* continue learning */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-800">
              <Play className="h-4 w-4 text-violet-500" /> Continue Learning
            </h3>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {continueLearning.map(({ subject, topic, progress, lessons, tint }) => (
                <button
                  key={topic}
                  type="button"
                  className="group overflow-hidden rounded-2xl border border-navy-100 bg-white text-left shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className={cn('h-1.5 bg-gradient-to-r', tint)} />
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-navy-400">{subject}</p>
                    <p className="mt-1 text-sm font-bold text-navy-800">{topic}</p>
                    <p className="mt-0.5 text-xs text-navy-400">{lessons}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy-100">
                        <div className={cn('h-full rounded-full bg-gradient-to-r', tint)} style={{ width: `${progress}%` }} />
                      </div>
                      <span className="text-xs font-bold text-navy-700">{progress}%</span>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-600 transition-transform group-hover:translate-x-0.5">
                      Resume <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {/* progress chart */}
            <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-bold text-navy-800">
                  <TrendingUp className="h-4 w-4 text-royal-500" /> Quiz Performance
                </h3>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                  ↑ 18% this term
                </span>
              </div>
              <div className="mt-4 h-28">
                <ProgressChart />
              </div>
              <p className="mt-2 text-[11px] text-navy-400">Last 10 quizzes · sample data</p>
            </div>

            {/* upcoming practice */}
            <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
              <div className="border-b border-navy-100 px-5 py-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-navy-800">
                  <CalendarClock className="h-4 w-4 text-violet-500" /> Upcoming Practice
                </h3>
              </div>
              <ul className="divide-y divide-navy-50">
                {upcoming.map(({ title, due, icon: Icon }) => (
                  <li key={title} className="flex items-center gap-3 px-5 py-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="flex-1 text-[13px] font-medium text-navy-700">{title}</p>
                    <span className="text-xs font-semibold text-navy-400">{due}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {/* recommended */}
            <div>
              <h3 className="font-display text-base font-bold text-navy-800">Recommended Subjects</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {recommended.map(({ name, reason, icon, tint }) => (
                  <button
                    key={name}
                    type="button"
                    className="rounded-2xl border border-navy-100 bg-white p-4 text-center shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <span className={cn('mx-auto flex h-10 w-10 items-center justify-center rounded-xl text-lg', tint)}>
                      {icon}
                    </span>
                    <p className="mt-2 text-sm font-bold text-navy-800">{name}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-navy-400">{reason}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* recent activity */}
            <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
              <div className="border-b border-navy-100 px-5 py-4">
                <h3 className="text-sm font-bold text-navy-800">Recent Activities</h3>
              </div>
              <ul className="divide-y divide-navy-50">
                {recentActivity.map((a, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 px-5 py-3">
                    <p className={cn('text-[13px] font-medium', a.tone)}>{a.text}</p>
                    <span className="shrink-0 text-[11px] text-navy-400">{a.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        ) : (
          <StudentPageContent page={activeNav} />
        )}
      </div>
    </div>
  );
}
