import { useState, type FormEvent } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  FileText,
  ClipboardList,
  HelpCircle,
  CheckCircle2,
  Presentation,
  Library,
  Bookmark,
  Settings,
  Menu,
  X,
  Sparkles,
  Plus,
  StickyNote,
  ListChecks,
  FileQuestion,
  Clock,
  TrendingUp,
  BookOpen,
  Users,
  CalendarDays,
  MessagesSquare,
  BarChart3,
} from 'lucide-react';
import { DemoBanner } from '@/components/DemoBanner';
import { cn } from '@/lib/utils';

type TeacherPage =
  | 'Dashboard'
  | 'AI Lesson Planner'
  | 'Teaching Materials'
  | 'Assessment Generator'
  | 'Question Bank'
  | 'Presentation Creator'
  | 'Curriculum Library'
  | 'Saved Resources'
  | 'Student Management'
  | 'Calendar'
  | 'Messages'
  | 'Analytics'
  | 'Account Settings';

const navItems: { icon: typeof LayoutDashboard; label: TeacherPage }[] = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: CalendarCheck, label: 'AI Lesson Planner' },
  { icon: FileText, label: 'Teaching Materials' },
  { icon: ClipboardList, label: 'Assessment Generator' },
  { icon: HelpCircle, label: 'Question Bank' },
  { icon: Presentation, label: 'Presentation Creator' },
  { icon: Library, label: 'Curriculum Library' },
  { icon: Bookmark, label: 'Saved Resources' },
  { icon: Users, label: 'Student Management' },
  { icon: CalendarDays, label: 'Calendar' },
  { icon: MessagesSquare, label: 'Messages' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Settings, label: 'Account Settings' },
];

const stats = [
  { icon: CalendarCheck, label: 'Lesson Plans Created', value: '24', delta: '+4 this week', tint: 'bg-royal-50 text-royal-600' },
  { icon: FileText, label: 'Resources Generated', value: '68', delta: '+12 this week', tint: 'bg-violet-50 text-violet-600' },
  { icon: ClipboardList, label: 'Assessments Created', value: '15', delta: '+2 this week', tint: 'bg-cyan/10 text-cyan' },
  { icon: Bookmark, label: 'Saved Materials', value: '41', delta: '+6 this week', tint: 'bg-emerald-50 text-emerald-600' },
];

const quickActions = [
  { icon: CalendarCheck, label: 'Create Lesson Plan', hint: 'AI-assisted, NaCCA aligned', tint: 'bg-royal-50 text-royal-600' },
  { icon: StickyNote, label: 'Generate Teaching Notes', hint: 'Structured topic notes', tint: 'bg-violet-50 text-violet-600' },
  { icon: ListChecks, label: 'Create Assessment', hint: 'Quiz, test or full exam', tint: 'bg-cyan/10 text-cyan' },
  { icon: FileQuestion, label: 'Generate Questions', hint: 'From your question bank', tint: 'bg-amber-50 text-amber-600' },
];

const activity = [
  { icon: CalendarCheck, text: 'Lesson plan "Photosynthesis" generated for Integrated Science, Year 8', time: '12 min ago', tint: 'bg-royal-50 text-royal-600' },
  { icon: ClipboardList, text: 'Assessment "Fractions — End of Unit Test" created', time: '2 hours ago', tint: 'bg-violet-50 text-violet-600' },
  { icon: HelpCircle, text: '10 questions added to the Question Bank from "Forces & Motion"', time: 'Yesterday', tint: 'bg-cyan/10 text-cyan' },
  { icon: Presentation, text: 'Presentation "Intro to Algebra" exported', time: '2 days ago', tint: 'bg-amber-50 text-amber-600' },
  { icon: FileText, text: 'Teaching notes "Ecosystems" saved to resources', time: '3 days ago', tint: 'bg-emerald-50 text-emerald-600' },
];

const pageDetails: Record<Exclude<TeacherPage, 'Dashboard'>, { description: string }> = {
  'AI Lesson Planner': { description: 'Build a clear, curriculum-aligned lesson plan in a few steps.' },
  'Teaching Materials': { description: 'Create notes, worksheets and handouts for your next class.' },
  'Assessment Generator': { description: 'Prepare quizzes and assessments with ready-to-use questions.' },
  'Question Bank': { description: 'Browse and organise questions for your classes.' },
  'Presentation Creator': { description: 'Turn a topic into a classroom-ready presentation.' },
  'Curriculum Library': { description: 'Explore the basic-school curriculum by level and subject.' },
  'Saved Resources': { description: 'Find the teaching materials you have saved for later.' },
  'Student Management': { description: 'Keep your classes and learner progress organised.' },
  Calendar: { description: 'Plan upcoming lessons, assessments and school events.' },
  Messages: { description: 'Stay connected with your school community.' },
  Analytics: { description: 'Review class engagement and learning progress.' },
  'Account Settings': { description: 'Manage your educator profile and workspace preferences.' },
};

function WorkspaceForm({
  fields,
  buttonLabel,
  onSubmit,
}: {
  fields: { label: string; placeholder: string; type?: string }[];
  buttonLabel: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map(({ label, placeholder, type = 'text' }) => (
        <label key={label} className="text-xs font-semibold text-navy-700">
          {label}
          <input
            type={type}
            placeholder={placeholder}
            required
            className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-normal outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
          />
        </label>
      ))}
      <button
        type="submit"
        className="sm:col-span-2 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-royal px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-95"
      >
        <Sparkles className="h-4 w-4" />
        {buttonLabel}
      </button>
    </form>
  );
}

interface LessonPlan {
  subject: string;
  className: string;
  topic: string;
  duration: string;
  objectives: string[];
  materials: string[];
  phases: { phase: string; time: string; activity: string }[];
  assessment: string[];
  homework: string;
}

const pickFrom = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

function generateLessonPlan(subject: string, className: string, topic: string): LessonPlan {
  const starters = [
    `Quick oral warm-up: learners share anything they already know or have heard about ${topic}; the teacher notes their ideas on the board.`,
    `Show a short real-life example connected to ${topic} and ask learners what they notice. Collect their observations on the board.`,
    `Two-minute brain dump: each learner writes one sentence about what they think ${topic} means, then a few share with the class.`,
  ];
  const introductions = [
    `Teacher introduces the key ideas and vocabulary of ${topic}, using a large labelled diagram on the board while learners copy it into their exercise books.`,
    `Teacher explains ${topic} step by step, connecting it to a familiar Ghanaian example, and checks understanding with quick show-of-hands questions.`,
    `Teacher presents the main concepts of ${topic} through a worked example on the board, thinking aloud so learners can follow the reasoning.`,
  ];
  const groupActivities = [
    `In small groups, learners complete a short ${subject} task on ${topic} from their textbook. Each group records their answers on chart paper and presents them to the class.`,
    `Groups rotate through three activity stations, each with a different ${topic} challenge card. Groups discuss, solve and compare their answers at the end.`,
    `Each group receives a different ${topic} scenario to work through together. They agree on an answer, explain how they got it and elect one member to present.`,
  ];
  const practiceTasks = [
    `Individually, learners solve 4–5 short ${subject} questions on ${topic} from the board while the teacher moves around checking work and giving support.`,
    `Learners complete a short written exercise on ${topic} in their exercise books; early finishers try one bonus challenge question.`,
    `Learners apply what they learned by answering a set of graded questions on ${topic}, starting easy and building to one exam-style question.`,
  ];
  const plenaries = [
    `Quick recap: teacher asks learners to state one thing they learned about ${topic}. Two or three learners share, and the teacher corrects any misconceptions.`,
    `Exit ticket: each learner writes one fact and one question they still have about ${topic} and hands it in before leaving.`,
    `True-or-false round: teacher reads four statements about ${topic}; learners show thumbs up or down, and the teacher explains the tricky ones.`,
  ];
  const materialsPool = [
    'Textbook and syllabus',
    'Chalkboard or whiteboard with markers/chalk',
    'Chart paper and marker',
    'Learner exercise books',
    'Real-life objects or picture cards related to the topic',
    'Worksheet or question handout',
  ];
  const shuffledMaterials = [...materialsPool].sort(() => Math.random() - 0.5).slice(0, 4);

  return {
    subject,
    className,
    topic,
    duration: '45 minutes',
    objectives: [
      `Explain ${topic} in their own words using everyday examples.`,
      `Identify the key ideas and vocabulary related to ${topic}.`,
      `Apply their understanding of ${topic} to complete ${subject} tasks correctly.`,
      `Work with classmates to summarise what ${topic} means and why it matters.`,
    ],
    materials: shuffledMaterials,
    phases: [
      { phase: 'Starter', time: '5 mins', activity: pickFrom(starters) },
      { phase: 'Introduction of the topic', time: '10 mins', activity: pickFrom(introductions) },
      { phase: 'Group activity', time: '15 mins', activity: pickFrom(groupActivities) },
      { phase: 'Individual practice', time: '10 mins', activity: pickFrom(practiceTasks) },
      { phase: 'Plenary', time: '5 mins', activity: pickFrom(plenaries) },
    ],
    assessment: [
      'Observation during group work and class discussion',
      'Marking of the individual practice exercise',
      'Exit-ticket responses at the end of the lesson',
    ],
    homework: `Give learners a short take-home task: ask a family member or neighbour what they know about ${topic} and write two sentences about it in their exercise books.`,
  };
}

function LessonPlannerPage() {
  const [subject, setSubject] = useState('');
  const [className, setClassName] = useState('');
  const [topic, setTopic] = useState('');
  const [plan, setPlan] = useState<LessonPlan | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPlan(generateLessonPlan(subject.trim(), className.trim(), topic.trim()));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!plan) return;
    const text = [
      `Lesson Plan — ${plan.subject} (${plan.className})`,
      `Topic: ${plan.topic} · Duration: ${plan.duration}`,
      '',
      'Learning objectives — by the end of the lesson, learners will be able to:',
      ...plan.objectives.map((o) => `- ${o}`),
      '',
      'Lesson phases:',
      ...plan.phases.map((p) => `${p.phase} (${p.time}): ${p.activity}`),
      '',
      'Materials needed:',
      ...plan.materials.map((m) => `- ${m}`),
      '',
      'Assessment for learning:',
      ...plan.assessment.map((a) => `- ${a}`),
      '',
      `Homework: ${plan.homework}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
        <h3 className="font-display text-base font-bold text-navy-800">Create a lesson plan</h3>
        <p className="mt-1 text-sm text-navy-500">Start with the subject, class and topic you want to prepare.</p>
        <form onSubmit={handleGenerate} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-navy-700">
            Subject
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Integrated Science"
              className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-normal outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
            />
          </label>
          <label className="text-xs font-semibold text-navy-700">
            Class
            <input
              required
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Basic 8"
              className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-normal outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
            />
          </label>
          <label className="text-xs font-semibold text-navy-700 sm:col-span-2">
            Topic
            <input
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Photosynthesis"
              className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-normal outline-none transition-colors placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
            />
          </label>
          <button
            type="submit"
            className="sm:col-span-2 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-royal px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            {plan ? 'Generate New Plan' : 'Generate Lesson Plan'}
          </button>
        </form>
      </div>

      {plan && (
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-lift">
          <div className="bg-gradient-royal px-6 py-5 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">Generated lesson plan</p>
            <h3 className="mt-1 font-display text-xl font-extrabold">{plan.topic}</h3>
            <p className="mt-1 text-sm text-white/80">
              {plan.subject} · {plan.className} · {plan.duration}
            </p>
          </div>

          <div className="space-y-6 p-6">
            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-royal-600">Learning objectives</h4>
              <p className="mt-1 text-[13px] font-medium text-navy-500">By the end of the lesson, learners will be able to:</p>
              <ul className="mt-2 space-y-2">
                {plan.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-navy-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {objective}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-royal-600">Lesson phases</h4>
              <div className="mt-3 space-y-3">
                {plan.phases.map(({ phase, time, activity }) => (
                  <div key={phase} className="rounded-xl border border-navy-100 bg-navy-50/60 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[13px] font-bold text-navy-800">{phase}</p>
                      <span className="rounded-full bg-royal-50 px-2.5 py-1 text-[11px] font-bold text-royal-600">{time}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-navy-600">{activity}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-royal-600">Materials needed</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {plan.materials.map((material) => (
                  <span key={material} className="rounded-full border border-navy-100 bg-white px-3 py-1.5 text-xs font-medium text-navy-700">
                    {material}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-royal-600">Assessment for learning</h4>
              <ul className="mt-2 space-y-2">
                {plan.assessment.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-navy-700">
                    <ListChecks className="mt-0.5 h-4 w-4 shrink-0 text-royal-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-royal-600">Homework</h4>
              <p className="mt-2 text-[13px] leading-relaxed text-navy-700">{plan.homework}</p>
            </section>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-royal-200 bg-royal-50 px-4 py-2.5 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-100"
            >
              <Bookmark className="h-4 w-4" />
              {copied ? 'Plan copied to clipboard' : 'Copy plan as text'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TeacherPageContent({ page }: { page: Exclude<TeacherPage, 'Dashboard'> }) {
  const [notice, setNotice] = useState('');
  const details = pageDetails[page];
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(`${page} is ready for your input. This workspace will connect to your saved resources next.`);
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="rounded-2xl border border-royal-100 bg-gradient-royal-soft p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-royal-600">Teacher workspace</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-800">{page}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">{details.description}</p>
      </div>

      {page === 'AI Lesson Planner' && <LessonPlannerPage />}

      {page === 'Assessment Generator' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">Create an assessment</h3>
          <p className="mt-1 text-sm text-navy-500">Choose the scope and number of questions for your assessment.</p>
          <div className="mt-5">
            <WorkspaceForm
              fields={[
                { label: 'Subject', placeholder: 'Mathematics' },
                { label: 'Class', placeholder: 'Basic 7' },
                { label: 'Number of Questions', placeholder: '20', type: 'number' },
              ]}
              buttonLabel="Generate Assessment"
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}

      {page === 'Teaching Materials' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">Generate teaching materials</h3>
          <div className="mt-5">
            <WorkspaceForm
              fields={[
                { label: 'Material Type', placeholder: 'Worksheet or teaching notes' },
                { label: 'Subject', placeholder: 'English Language' },
                { label: 'Class', placeholder: 'Basic 5' },
              ]}
              buttonLabel="Create Materials"
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}

      {page === 'Presentation Creator' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">Create a presentation</h3>
          <div className="mt-5">
            <WorkspaceForm
              fields={[
                { label: 'Subject', placeholder: 'Our World Our People' },
                { label: 'Topic', placeholder: 'Our community' },
                { label: 'Number of Slides', placeholder: '8', type: 'number' },
              ]}
              buttonLabel="Create Presentation"
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}

      {page === 'Question Bank' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">Question bank</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {['Mathematics · Basic 7', 'Science · Basic 8', 'English · Basic 6'].map((item) => (
              <button key={item} type="button" onClick={() => setNotice(`${item} selected.`)} className="rounded-xl border border-navy-100 p-4 text-left transition-colors hover:border-royal-300 hover:bg-royal-50">
                <p className="text-sm font-semibold text-navy-800">{item}</p>
                <p className="mt-1 text-xs text-navy-400">View saved questions</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {page === 'Curriculum Library' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {['Kindergarten', 'Lower Primary', 'Upper Primary', 'Junior High · BECE'].map((level) => (
            <button key={level} type="button" onClick={() => setNotice(`${level} curriculum selected.`)} className="rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-royal-200 hover:shadow-lift">
              <p className="font-display text-base font-bold text-navy-800">{level}</p>
              <p className="mt-1 text-sm text-navy-500">Browse subjects, strands and learning indicators.</p>
            </button>
          ))}
        </div>
      )}

      {page === 'Saved Resources' && (
        <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
          {['Photosynthesis · Lesson Plan', 'Fractions · Assessment', 'Ecosystems · Teaching Notes'].map((resource) => (
            <button key={resource} type="button" onClick={() => setNotice(`${resource} selected.`)} className="flex w-full items-center justify-between border-b border-navy-100 px-5 py-4 text-left last:border-0 hover:bg-navy-50">
              <span className="text-sm font-semibold text-navy-800">{resource}</span>
              <span className="text-xs font-medium text-royal-600">Open</span>
            </button>
          ))}
        </div>
      )}

      {page === 'Student Management' && (
        <div className="grid gap-4 sm:grid-cols-3">
          {['Basic 7 · 32 learners', 'Basic 8 · 28 learners', 'Basic 9 · 35 learners'].map((className) => (
            <button key={className} type="button" onClick={() => setNotice(`${className} selected.`)} className="rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-soft hover:border-royal-200">
              <Users className="h-5 w-5 text-royal-600" />
              <p className="mt-3 text-sm font-bold text-navy-800">{className}</p>
              <p className="mt-1 text-xs text-navy-400">View class progress</p>
            </button>
          ))}
        </div>
      )}

      {page === 'Calendar' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-royal-600" /><h3 className="font-display text-base font-bold text-navy-800">Upcoming schedule</h3></div>
          <div className="mt-5 space-y-3">
            {['Today · Basic 8 Science lesson', 'Tomorrow · Mathematics assessment', 'Friday · Parent progress review'].map((event) => (
              <button key={event} type="button" onClick={() => setNotice(`${event} selected.`)} className="block w-full rounded-xl bg-navy-50 px-4 py-3 text-left text-sm font-medium text-navy-700 hover:bg-royal-50">{event}</button>
            ))}
          </div>
        </div>
      )}

      {page === 'Messages' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-3"><MessagesSquare className="h-5 w-5 text-royal-600" /><h3 className="font-display text-base font-bold text-navy-800">Messages</h3></div>
          <div className="mt-5 space-y-3">
            {['Head of Department · Curriculum review', 'Basic 8 class · Homework question', 'School admin · Upcoming event'].map((message) => (
              <button key={message} type="button" onClick={() => setNotice(`${message} selected.`)} className="block w-full rounded-xl border border-navy-100 px-4 py-3 text-left text-sm font-medium text-navy-700 hover:border-royal-200 hover:bg-royal-50">{message}</button>
            ))}
          </div>
        </div>
      )}

      {page === 'Analytics' && (
        <div className="grid gap-4 sm:grid-cols-3">
          {[['84%', 'Average class score'], ['92%', 'Lesson completion'], ['18%', 'Engagement growth']].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft"><BarChart3 className="h-5 w-5 text-royal-600" /><p className="mt-3 font-display text-2xl font-extrabold text-navy-800">{value}</p><p className="text-xs text-navy-400">{label}</p></div>
          ))}
        </div>
      )}

      {page === 'Account Settings' && (
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-bold text-navy-800">Account settings</h3>
          <div className="mt-5"><WorkspaceForm fields={[{ label: 'Display Name', placeholder: 'Ms. Abena M.' }, { label: 'School', placeholder: 'Your school name' }]} buttonLabel="Save Settings" onSubmit={handleSubmit} /></div>
        </div>
      )}

      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
    </div>
  );
}

interface TeacherDashboardProps {
  preview?: boolean;
  embedded?: boolean;
}

export function TeacherDashboard({ preview = false, embedded = false }: TeacherDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(!preview);
  const [activeNav, setActiveNav] = useState<TeacherPage>('Dashboard');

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
                  ? 'bg-royal-500/20 text-white'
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
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">
                MA
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">Ms. Abena M.</p>
                <p className="text-[10px] text-navy-400">Science Educator</p>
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
                Welcome back, Educator!
              </h2>
              <p className="text-xs text-navy-400">Here is your preparation overview for today.</p>
            </div>
            {preview && <DemoBanner label="Sample dashboard" />}
          </div>
        </div>

        {activeNav === 'Dashboard' ? (
          <div className="space-y-6 p-6 lg:p-8">
          {/* stats */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ icon: Icon, label, value, delta, tint }) => (
              <div key={label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', tint)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <TrendingUp className="h-3 w-3" /> {delta}
                  </span>
                </div>
                <p className="mt-3 font-display text-2xl font-extrabold text-navy-800">{value}</p>
                <p className="text-xs text-navy-400">{label}</p>
              </div>
            ))}
          </div>

          {/* quick actions */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-800">
              <Sparkles className="h-4 w-4 text-royal-500" />
              What would you like to prepare today?
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map(({ icon: Icon, label, hint, tint }) => (
                <button
                  key={label}
                  type="button"
                  className="group rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-royal-200 hover:shadow-lift"
                >
                  <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl', tint)}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-bold text-navy-800">{label}</p>
                  <p className="mt-0.5 text-xs text-navy-400">{hint}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-royal-600 opacity-0 transition-opacity group-hover:opacity-100">
                    <Plus className="h-3 w-3" /> Start now
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* activity */}
          <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-navy-800">
                <Clock className="h-4 w-4 text-royal-500" /> Recent Activity
              </h3>
              <span className="text-xs font-medium text-navy-400">Sample data</span>
            </div>
            <ul className="divide-y divide-navy-50">
              {activity.map(({ icon: Icon, text, time, tint }, i) => (
                <li key={i} className="flex items-start gap-3 px-5 py-3.5">
                  <span className={cn('mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', tint)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium leading-snug text-navy-700">{text}</p>
                    <p className="mt-0.5 text-[11px] text-navy-400">{time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* tip strip */}
          <div className="flex items-start gap-3 rounded-2xl border border-royal-100 bg-royal-50/70 p-5">
            <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />
            <p className="text-[13px] leading-relaxed text-navy-700">
              <span className="font-bold">Teaching tip:</span> generate your assessments right
              after creating a lesson plan — the question suggestions stay aligned with the
              objectives you just set.
            </p>
          </div>
          </div>
        ) : (
          <TeacherPageContent page={activeNav} />
        )}
      </div>
    </div>
  );
}
