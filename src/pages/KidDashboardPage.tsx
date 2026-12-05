import { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Gamepad2,
  GraduationCap,
  Home,
  LogOut,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CLASS_NAMES, clearStudentSession, getStudentSession } from '@/lib/studentSession';
import { cn } from '@/lib/utils';

type KidPage = 'Dashboard Home' | 'My Assignment' | 'Score' | 'Quiz Generator' | 'Fun';

const navItems: { icon: typeof Home; label: KidPage }[] = [
  { icon: Home, label: 'Dashboard Home' },
  { icon: ClipboardList, label: 'My Assignment' },
  { icon: Trophy, label: 'Score' },
  { icon: Sparkles, label: 'Quiz Generator' },
  { icon: Gamepad2, label: 'Fun' },
];

interface Assignment {
  id: string;
  title: string;
  body: string;
  image_url: string | null;
  due_date: string | null;
}

interface ScoreRow {
  id: string;
  label: string;
  points: number;
  kind: 'assignment' | 'puzzle';
}

interface Question {
  question: string;
  options: string[];
  answer: number;
}

const TOPIC_QUESTIONS: Record<string, (topic: string) => Question[]> = {
  plants: () => [
    { question: 'What do plants need to make their own food?', options: ['Sunlight', 'Sand', 'Stones', 'Plastic'], answer: 0 },
    { question: 'Which part of the plant takes in water from the soil?', options: ['Roots', 'Flower', 'Leaf', 'Fruit'], answer: 0 },
    { question: 'Plants give out which gas that people need to breathe?', options: ['Oxygen', 'Smoke', 'Dust', 'Steam'], answer: 0 },
    { question: 'Which part of the plant holds it upright?', options: ['The stem', 'The petal', 'The seed coat', 'The fruit'], answer: 0 },
    { question: 'Where do most seeds grow into new plants?', options: ['In the soil', 'On stones', 'In the sky', 'On glass'], answer: 0 },
  ],
  water: () => [
    { question: 'Water becomes ice when it is…', options: ['Very cold', 'Very hot', 'Warm', 'Salty'], answer: 0 },
    { question: 'Rain is a form of…', options: ['Water', 'Fire', 'Light', 'Wind only'], answer: 0 },
    { question: 'Which action saves water at home?', options: ['Turning off the tap while brushing your teeth', 'Leaving taps open', 'Washing with a hose all day', 'Watering plants at noon'], answer: 0 },
    { question: 'Water boils and turns into steam when it is…', options: ['Heated', 'Frozen', 'Filtered', 'Poured'], answer: 0 },
    { question: 'Clean water is important because…', options: ['Our bodies need it to stay healthy', 'It makes phones work', 'It paints houses', 'It grows money'], answer: 0 },
  ],
  animals: () => [
    { question: 'Which animal lays eggs?', options: ['Hen', 'Goat', 'Cat', 'Dog'], answer: 0 },
    { question: 'Animals that eat only plants are called…', options: ['Herbivores', 'Carnivores', 'Omnivores', 'Insects'], answer: 0 },
    { question: 'Which animal lives in water?', options: ['Fish', 'Fowl', 'Goat', 'Sheep'], answer: 0 },
    { question: 'A young dog is called a…', options: ['Puppy', 'Kitten', 'Calf', 'Kid'], answer: 0 },
    { question: 'Why do animals need food?', options: ['To get energy to live and grow', 'To be able to talk', 'To be able to read', 'To sleep all day'], answer: 0 },
  ],
  body: () => [
    { question: 'Which organ pumps blood around your body?', options: ['The heart', 'The ear', 'The hand', 'The knee'], answer: 0 },
    { question: 'We use our ______ to see.', options: ['eyes', 'ears', 'nose', 'toes'], answer: 0 },
    { question: 'Brushing your teeth every day prevents…', options: ['Tooth decay', 'Malaria', 'Hiccups', 'Yawning'], answer: 0 },
    { question: 'How many sense organs do humans have?', options: ['5', '2', '3', '10'], answer: 0 },
    { question: 'Eating fruits and vegetables helps us to…', options: ['Stay healthy', 'Fly', 'Sleep all day', 'Run faster than cars'], answer: 0 },
  ],
  numbers: () => [
    { question: 'What number comes after 49?', options: ['50', '40', '94', '4'], answer: 0 },
    { question: '12 + 8 = ?', options: ['20', '18', '21', '4'], answer: 0 },
    { question: 'Which number is the biggest?', options: ['99', '19', '90', '91'], answer: 0 },
    { question: '15 − 6 = ?', options: ['9', '8', '10', '7'], answer: 0 },
    { question: 'How many days are in one week?', options: ['7', '5', '10', '30'], answer: 0 },
  ],
  fractions: () => [
    { question: 'One half written as a fraction is…', options: ['1/2', '1/3', '2/1', '1/4'], answer: 0 },
    { question: 'Which fraction is bigger?', options: ['1/2', '1/4', '1/8', '1/10'], answer: 0 },
    { question: 'Half of 10 is…', options: ['5', '2', '8', '20'], answer: 0 },
    { question: 'A quarter (1/4) of 8 sweets is…', options: ['2 sweets', '4 sweets', '6 sweets', '8 sweets'], answer: 0 },
    { question: '1/2 + 1/2 =', options: ['1 whole', '1/4', '2 wholes', '1/3'], answer: 0 },
  ],
  multiplication: () => [
    { question: '6 × 7 = ?', options: ['42', '36', '48', '13'], answer: 0 },
    { question: '9 × 4 = ?', options: ['36', '27', '45', '32'], answer: 0 },
    { question: 'Which is the same as 5 × 3?', options: ['5 + 5 + 5', '5 + 3', '3 + 3 + 3 + 3', '53'], answer: 0 },
    { question: '8 × 0 = ?', options: ['0', '8', '80', '1'], answer: 0 },
    { question: '12 × 3 = ?', options: ['36', '30', '39', '24'], answer: 0 },
  ],
  reading: () => [
    { question: 'Which word is a naming word (noun)?', options: ['School', 'Quickly', 'Happy', 'Slowly'], answer: 0 },
    { question: 'The plural of "box" is…', options: ['Boxes', 'Boxs', 'Boxies', 'Box'], answer: 0 },
    { question: 'Which sentence is written correctly?', options: ['We live in Ghana.', 'we Live in ghana.', 'WE live in ghana.', 'we live in ghana.'], answer: 0 },
    { question: 'The opposite of "big" is…', options: ['Small', 'Tall', 'Huge', 'Long'], answer: 0 },
    { question: 'Which word rhymes with "cat"?', options: ['Hat', 'Dog', 'Sun', 'Car'], answer: 0 },
  ],
  matter: () => [
    { question: 'Which object floats in water?', options: ['A plastic bottle cap', 'An iron nail', 'A stone', 'A coin'], answer: 0 },
    { question: 'We use a thermometer to measure…', options: ['Temperature', 'Length', 'Weight', 'Time'], answer: 0 },
    { question: 'Which one is a source of light?', options: ['The Sun', 'A stone', 'A book', 'A chair'], answer: 0 },
    { question: 'When ice melts it becomes…', options: ['Water', 'Steam', 'Rock', 'Air'], answer: 0 },
    { question: 'Which material lets electricity pass through?', options: ['Metal', 'Wood', 'Rubber', 'Cloth'], answer: 0 },
  ],
  maps: () => [
    { question: 'The capital city of Ghana is…', options: ['Accra', 'Kumasi', 'Tamale', 'Cape Coast'], answer: 0 },
    { question: 'A map is a drawing that shows…', options: ['Places from above', 'The inside of our body', 'Stars only', 'Songs'], answer: 0 },
    { question: 'Which one is a natural feature?', options: ['A river', 'A chair', 'A car', 'A book'], answer: 0 },
    { question: 'Ghana is found on which continent?', options: ['Africa', 'Europe', 'Asia', 'America'], answer: 0 },
    { question: 'The sun rises from which direction?', options: ['East', 'West', 'North', 'South'], answer: 0 },
  ],
  ict: () => [
    { question: 'Which part of a computer shows you pictures and words?', options: ['The monitor', 'The mouse pad', 'The keyboard', 'The box'], answer: 0 },
    { question: 'The mouse is used to…', options: ['Point and click', 'Print paper', 'Charge the computer', 'Clean the screen'], answer: 0 },
    { question: 'Which one is a computer?', options: ['A laptop', 'A broom', 'A bucket', 'A kettle'], answer: 0 },
    { question: 'The keyboard helps us to…', options: ['Type letters and numbers', 'Draw on paper', 'Take photos', 'Cook food'], answer: 0 },
    { question: 'Before computers, people wrote with…', options: ['Pen and paper', 'Tablets only', 'Cameras', 'Robots'], answer: 0 },
  ],
  climate: () => [
    { question: 'The time of year when rain falls often is called the…', options: ['Wet season', 'Dry season', 'Winter', 'Spring'], answer: 0 },
    { question: 'We use a ______ to check how hot or cold it is.', options: ['thermometer', 'ruler', 'clock', 'scale'], answer: 0 },
    { question: 'The sun gives us…', options: ['Light and heat', 'Rain only', 'Wind only', 'Snow'], answer: 0 },
    { question: 'Harmattan is known for…', options: ['Dry and dusty air', 'Heavy snow', 'Earthquakes', 'Fish rain'], answer: 0 },
    { question: 'Dark clouds in the sky usually bring…', options: ['Rain', 'Volcanoes', 'Sandstorms', 'Rainbows'], answer: 0 },
  ],
};

const TOPIC_KEYS: [string[], keyof typeof TOPIC_QUESTIONS][] = [
  [['plant', 'tree', 'crop', 'flower', 'seed'], 'plants'],
  [['water', 'river', 'rain', 'ocean', 'sea'], 'water'],
  [['animal', 'bird', 'fish', 'livestock', 'pet'], 'animals'],
  [['body', 'health', 'teeth', 'tooth', 'hygiene', 'sense', 'nutrition', 'food'], 'body'],
  [['number', 'count', 'addition', 'adding', 'add', 'subtraction', 'subtract', 'take away', 'plus', 'minus'], 'numbers'],
  [['fraction', 'half', 'quarter'], 'fractions'],
  [['multiply', 'multiplication', 'times table', 'division', 'divide'], 'multiplication'],
  [['reading', 'english', 'grammar', 'noun', 'verb', 'spelling', 'writing', 'comprehension', 'literacy'], 'reading'],
  [['matter', 'material', 'light', 'sound', 'heat', 'magnet', 'electricity', 'science'], 'matter'],
  [['map', 'ghana', 'social', 'community', 'country', 'africa', 'citizen'], 'maps'],
  [['ict', 'computer', 'technology', 'computing', 'mouse', 'keyboard', 'internet'], 'ict'],
  [['weather', 'climate', 'season', 'harmattan', 'air', 'sky', 'sun', 'wind'], 'climate'],
];

function makeQuiz(topic: string): Question[] {
  const cleaned = topic.trim();
  const lower = cleaned.toLowerCase();
  const matched = TOPIC_KEYS.find(([words]) => words.some((w) => lower.includes(w)));
  const build = matched ? TOPIC_QUESTIONS[matched[1]] : null;

  const questions = build
    ? build(cleaned)
    : [
        { question: `Which of these is the best place to learn more about ${lower}?`, options: ['Our teacher and textbooks', 'Television adverts only', 'Rumours from friends', 'Guessing'], answer: 0 },
        { question: `A good first step when studying ${lower} is to…`, options: ['Read carefully and ask questions', "Copy a friend's work", 'Close the book', 'Sleep'], answer: 0 },
        { question: `Which one shows that you understand ${lower}?`, options: ['Explaining it in your own words', 'Memorising without understanding', 'Skipping the lessons', 'Shouting'], answer: 0 },
        { question: `Where can you practise more questions on ${lower}?`, options: ['On NOVAKORA EDU', 'From the fridge', 'In the dark', 'Nowhere'], answer: 0 },
        { question: `If you do not understand part of ${lower}, you should…`, options: ['Ask your teacher to explain again', 'Hide your book', 'Pretend you know', 'Tear your notes'], answer: 0 },
      ];

  return questions.map(({ question, options, answer }) => {
    const correct = options[answer];
    const shuffled = [...options].sort(() => Math.random() - 0.5);
    return { question, options: shuffled, answer: shuffled.indexOf(correct) };
  });
}

function HomePageKid({ name, className, go }: { name: string; className: string; go: (p: KidPage) => void }) {
  const cards: { icon: typeof Home; page: KidPage; title: string; hint: string; tint: string }[] = [
    { icon: ClipboardList, page: 'My Assignment', title: 'My Assignment', hint: 'See your class work', tint: 'bg-amber-400' },
    { icon: Trophy, page: 'Score', title: 'Score', hint: 'Your marks and points', tint: 'bg-emerald-400' },
    { icon: Sparkles, page: 'Quiz Generator', title: 'Quiz Generator', hint: 'Make a fun quiz', tint: 'bg-royal-500' },
    { icon: Gamepad2, page: 'Fun', title: 'Fun', hint: 'Puzzles for points', tint: 'bg-violet-500' },
  ];
  return (
    <div className="space-y-8 p-6 lg:p-8">
      <div className="rounded-3xl bg-gradient-royal p-8 text-white shadow-lift">
        <p className="text-sm font-bold uppercase tracking-widest text-white/70">Welcome</p>
        <h2 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">Hello, {name}!</h2>
        <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold">
          <GraduationCap className="h-4 w-4" /> {className}
        </p>
        <p className="mt-3 text-sm text-white/80">You are doing great. Pick a big button below and start learning!</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map(({ icon: Icon, page, title, hint, tint }) => (
          <button
            key={page}
            type="button"
            onClick={() => go(page)}
            className="group rounded-3xl border-4 border-navy-100 bg-white p-6 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', tint)}>
              <Icon className="h-7 w-7 text-white" />
            </span>
            <p className="mt-4 font-display text-lg font-extrabold text-navy-800">{title}</p>
            <p className="mt-1 text-sm text-navy-500">{hint}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function AssignmentsPage({ classCode, className }: { classCode: string; className: string }) {
  const [items, setItems] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase
      .from('assignments')
      .select('id, title, body, image_url, due_date')
      .eq('class_code', classCode)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) {
          setFailed(true);
          setItems([]);
        } else {
          setItems((data ?? []) as Assignment[]);
          setFailed(false);
        }
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [classCode]);

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="rounded-3xl bg-amber-400 p-6 text-navy-800 shadow-lift">
        <p className="text-xs font-bold uppercase tracking-widest">My work</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold">My Assignment</h2>
        <p className="mt-1 text-sm font-semibold">Only for {className} learners.</p>
      </div>

      {loading && <p className="p-4 text-sm font-semibold text-navy-500">Loading your assignments…</p>}
      {failed && <p className="rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">We could not load your assignments. Check the internet and try again.</p>}

      {!loading && !failed && items.length === 0 && (
        <p className="rounded-3xl border-4 border-dashed border-navy-100 bg-white p-8 text-center text-sm font-bold text-navy-400">
          No assignments for your class yet. Check again later!
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-3xl border-4 border-navy-100 bg-white shadow-soft">
            {item.image_url && (
              <img src={item.image_url} alt="" className="h-40 w-full object-cover" loading="lazy" />
            )}
            <div className="p-5">
              <h3 className="font-display text-base font-extrabold text-navy-800">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.body}</p>
              {item.due_date && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                  Due {new Date(`${item.due_date}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ScoresPage({ studentId, name, className }: { studentId: string; name: string; className: string }) {
  const [rows, setRows] = useState<ScoreRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase
      .from('student_scores')
      .select('id, label, points, kind')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) {
          setFailed(true);
          setRows([]);
        } else {
          setRows((data ?? []) as ScoreRow[]);
          setFailed(false);
        }
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [studentId]);

  const assignmentTotal = rows.filter((r) => r.kind === 'assignment').reduce((sum, r) => sum + r.points, 0);
  const puzzleTotal = rows.filter((r) => r.kind === 'puzzle').reduce((sum, r) => sum + r.points, 0);

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="rounded-3xl bg-emerald-400 p-6 text-navy-800 shadow-lift">
        <p className="text-xs font-bold uppercase tracking-widest">My results</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold">{name}'s Score</h2>
        <p className="mt-1 text-sm font-semibold">{className}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-3xl border-4 border-navy-100 bg-white p-6 text-center shadow-soft">
          <ClipboardList className="mx-auto h-9 w-9 text-royal-500" />
          <p className="mt-2 font-display text-4xl font-extrabold text-navy-800">{assignmentTotal}</p>
          <p className="text-sm font-bold text-navy-500">Assignment marks</p>
        </div>
        <div className="rounded-3xl border-4 border-navy-100 bg-white p-6 text-center shadow-soft">
          <Star className="mx-auto h-9 w-9 text-amber-400" />
          <p className="mt-2 font-display text-4xl font-extrabold text-navy-800">{puzzleTotal}</p>
          <p className="text-sm font-bold text-navy-500">Puzzle points</p>
        </div>
      </div>

      {loading && <p className="p-4 text-sm font-semibold text-navy-500">Loading your scores…</p>}
      {failed && <p className="rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">We could not load your scores. Check the internet and try again.</p>}

      {!loading && !failed && rows.length === 0 && (
        <p className="rounded-3xl border-4 border-dashed border-navy-100 bg-white p-8 text-center text-sm font-bold text-navy-400">
          No scores yet. Play the Fun puzzles and take a quiz to earn points!
        </p>
      )}

      {rows.length > 0 && (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="flex items-center justify-between gap-3 rounded-2xl border-4 border-navy-100 bg-white px-5 py-4 shadow-soft">
              <span className="text-sm font-bold text-navy-700">{row.label}</span>
              <span className={cn('rounded-full px-3 py-1 text-sm font-extrabold', row.kind === 'puzzle' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')}>
                +{row.points}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function QuizPage({ className, onFinish }: { className: string; onFinish: (topic: string, score: number) => void }) {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [quizTopic, setQuizTopic] = useState('');
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    if (!quiz) return 0;
    return quiz.reduce((total, q, i) => (answers[i] === q.answer ? total + 1 : total), 0);
  }, [answers, quiz]);

  const generate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuiz(makeQuiz(topic));
    setQuizTopic(topic.trim());
    setAnswers([]);
    setSubmitted(false);
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="rounded-3xl bg-royal-500 p-6 text-white shadow-lift">
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">Quiz time</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold">Quiz Generator</h2>
        <p className="mt-1 text-sm text-white/80">Type a topic, get 5 questions for {className}!</p>
      </div>

      <div className="rounded-3xl border-4 border-navy-100 bg-white p-6 shadow-soft">
        <form onSubmit={generate} className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className="flex-1 text-sm font-bold text-navy-800">
            My topic
            <input
              required
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Example: Plants"
              className="mt-2 w-full rounded-2xl border-2 border-navy-200 px-5 py-3.5 text-base font-semibold outline-none placeholder:font-normal placeholder:text-navy-300 focus:border-royal-400 focus:ring-4 focus:ring-royal-100"
            />
          </label>
          <button
            type="submit"
            className="rounded-2xl bg-royal-500 px-8 py-3.5 font-display text-base font-extrabold text-white shadow-lift transition-transform hover:scale-[1.03] hover:bg-royal-600 active:scale-95"
          >
            Generate
          </button>
        </form>
      </div>

      {quiz && (
        <div className="space-y-4">
          {quiz.map((q, qi) => (
            <div key={qi} className="rounded-3xl border-4 border-navy-100 bg-white p-5 shadow-soft">
              <p className="font-display text-base font-extrabold text-navy-800">
                {qi + 1}. {q.question}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((option, oi) => {
                  const chosen = answers[qi] === oi;
                  const isCorrect = q.options[q.answer] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => { const next = [...prev]; next[qi] = oi; return next; })}
                      className={cn(
                        'rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition-colors',
                        submitted && isCorrect && 'border-emerald-400 bg-emerald-50 text-emerald-700',
                        submitted && chosen && !isCorrect && 'border-red-300 bg-red-50 text-red-700',
                        !submitted && chosen && 'border-royal-400 bg-royal-50 text-royal-600',
                        !chosen && !submitted && 'border-navy-100 text-navy-600 hover:border-royal-200 hover:bg-royal-50/50',
                        submitted && !chosen && !isCorrect && 'border-navy-100 text-navy-400'
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {!submitted && (
            <button
              type="button"
              disabled={answers.filter((a) => a !== undefined).length < quiz.length}
              onClick={() => {
                setSubmitted(true);
                onFinish(quizTopic, score);
              }}
              className="w-full rounded-2xl bg-emerald-400 py-4 font-display text-lg font-extrabold text-navy-800 shadow-lift transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit My Answers
            </button>
          )}

          {submitted && (
            <div className="rounded-3xl bg-gradient-royal p-8 text-center text-white shadow-lift">
              <Trophy className="mx-auto h-12 w-12 text-amber-300" />
              <p className="mt-3 font-display text-4xl font-extrabold">
                {score} / {quiz.length}
              </p>
              <p className="mt-1 text-sm font-semibold text-white/80">
                {score === quiz.length ? 'Perfect! You are a superstar!' : score >= 3 ? 'Well done! Keep practising.' : 'Good try — practise and try again!'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface Puzzle {
  id: string;
  type: 'unscramble' | 'missing';
  display: string;
  answer: string;
  hint: string;
}

const PUZZLES: Puzzle[] = [
  { id: 'cat', type: 'unscramble', display: 'TAC', answer: 'CAT', hint: 'A pet that says "meow"' },
  { id: 'dog', type: 'unscramble', display: 'GOD', answer: 'DOG', hint: 'A pet that barks' },
  { id: 'sun', type: 'unscramble', display: 'NSU', answer: 'SUN', hint: 'It lights the sky in the day' },
  { id: 'school', type: 'missing', display: 'SCH__L', answer: 'SCHOOL', hint: 'You go here to learn' },
  { id: 'teacher', type: 'missing', display: 'T__CHER', answer: 'TEACHER', hint: 'The person who helps you learn' },
  { id: 'book', type: 'missing', display: 'B__K', answer: 'BOOK', hint: 'You read it' },
  { id: 'paper', type: 'missing', display: 'PA__R', answer: 'PAPER', hint: 'You write on it' },
  { id: 'house', type: 'missing', display: 'H__SE', answer: 'HOUSE', hint: 'Where a family lives' },
];

function FunPage({ onCorrect }: { onCorrect: (word: string) => void }) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [points, setPoints] = useState(0);

  const check = (puzzle: Puzzle) => {
    const guess = (inputs[puzzle.id] ?? '').trim().toUpperCase();
    if (!guess) return;
    if (guess === puzzle.answer) {
      if (!solved[puzzle.id]) {
        setSolved((prev) => ({ ...prev, [puzzle.id]: true }));
        setPoints((p) => p + 10);
        onCorrect(puzzle.answer);
      }
      setResults((prev) => ({ ...prev, [puzzle.id]: 'correct' }));
    } else {
      setResults((prev) => ({ ...prev, [puzzle.id]: 'wrong' }));
    }
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-violet-500 p-6 text-white shadow-lift">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">Play and win</p>
          <h2 className="mt-1 font-display text-2xl font-extrabold">Fun Puzzles</h2>
          <p className="mt-1 text-sm text-white/80">Unscramble the words and fill the missing letters. Each correct answer is +10 points!</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-display text-lg font-extrabold text-navy-800 shadow-lift">
          <Star className="h-5 w-5" /> {points} Points
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {PUZZLES.map((puzzle) => {
          const result = results[puzzle.id];
          const isSolved = solved[puzzle.id];
          return (
            <div key={puzzle.id} className="rounded-3xl border-4 border-navy-100 bg-white p-5 shadow-soft">
              <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
                {puzzle.type === 'unscramble' ? 'Unscramble' : 'Missing Letter'}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-[0.3em] text-navy-800">{puzzle.display}</p>
              <p className="mt-1 text-xs font-semibold text-navy-400">Hint: {puzzle.hint}</p>
              <div className="mt-4 flex gap-2">
                <input
                  value={inputs[puzzle.id] ?? ''}
                  disabled={isSolved}
                  onChange={(event) => setInputs((prev) => ({ ...prev, [puzzle.id]: event.target.value }))}
                  onKeyDown={(event) => { if (event.key === 'Enter') check(puzzle); }}
                  placeholder="Your answer"
                  className="min-w-0 flex-1 rounded-2xl border-2 border-navy-200 px-4 py-3 text-sm font-bold uppercase tracking-widest outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-navy-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 disabled:bg-emerald-50"
                />
                <button
                  type="button"
                  disabled={isSolved}
                  onClick={() => check(puzzle)}
                  className="rounded-2xl bg-violet-500 px-5 py-3 text-sm font-extrabold text-white transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:bg-emerald-400"
                >
                  {isSolved ? 'Done!' : 'Check'}
                </button>
              </div>
              {result === 'correct' && <p className="mt-2 text-sm font-extrabold text-emerald-600">Correct! +10 points</p>}
              {result === 'wrong' && <p className="mt-2 text-sm font-extrabold text-red-600">Try again!</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function KidDashboardPage() {
  const navigate = useNavigate();
  const [session] = useState(() => getStudentSession());
  const [activePage, setActivePage] = useState<KidPage>('Dashboard Home');

  if (!session) {
    return <Navigate to="/students-login" replace />;
  }

  const className = CLASS_NAMES[session.classCode] ?? `Class ${session.classCode}`;

  const handleLogout = () => {
    clearStudentSession();
    navigate('/students-login', { replace: true });
  };

  const saveScore = async (label: string, points: number, kind: 'assignment' | 'puzzle') => {
    const { error } = await supabase
      .from('student_scores')
      .insert({ student_id: session.id, label, points, kind });
    if (error) {
      // keep the child playing even if saving fails; scores refresh from the database next visit
      void error;
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)] overflow-hidden bg-navy-50/60">
      <aside className="flex w-16 shrink-0 flex-col bg-navy-800 lg:w-60">
        <div className="flex h-16 items-center gap-3 px-3 lg:px-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400">
            <GraduationCap className="h-5 w-5 text-navy-800" />
          </span>
          <span className="hidden font-display text-sm font-extrabold tracking-tight text-white lg:inline">
            NOVAKORA <span className="text-amber-300">EDU</span>
          </span>
        </div>
        <nav className="mt-2 flex-1 space-y-1.5 px-2 pb-4 lg:px-3" aria-label="Student menu">
          {navItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActivePage(label)}
              title={label}
              className={cn(
                'flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-[13px] font-bold transition-colors lg:text-sm',
                activePage === label
                  ? 'bg-amber-400 text-navy-800 shadow-lift'
                  : 'text-navy-200 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="hidden truncate lg:inline">{label}</span>
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3 lg:p-4">
          <button
            type="button"
            onClick={handleLogout}
            title="Log out"
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-[13px] font-bold text-navy-200 transition-colors hover:bg-red-500/20 hover:text-red-200 lg:text-sm"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span className="hidden lg:inline">Log Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {activePage === 'Dashboard Home' && (
          <HomePageKid name={session.name} className={className} go={setActivePage} />
        )}
        {activePage === 'My Assignment' && <AssignmentsPage classCode={session.classCode} className={className} />}
        {activePage === 'Score' && <ScoresPage studentId={session.id} name={session.name} className={className} />}
        {activePage === 'Quiz Generator' && (
          <QuizPage className={className} onFinish={(topic, quizScore) => void saveScore(`Quiz: ${topic}`, quizScore, 'assignment')} />
        )}
        {activePage === 'Fun' && <FunPage onCorrect={(word) => void saveScore(`Puzzle: ${word}`, 10, 'puzzle')} />}
      </main>
    </div>
  );
}

