import { useState } from 'react';
import {
  Pi,
  Languages,
  Dumbbell,
  Globe2,
  Palette,
  BookOpen,
  FlaskConical,
  Church,
  MonitorSmartphone,
  MessageCircle,
  Wrench,
  GraduationCap,
  Baby,
  Pencil,
  School,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Subject {
  name: string;
  icon: LucideIcon;
  tint: string;
}

interface Level {
  id: string;
  label: string;
  range: string;
  icon: LucideIcon;
  blurb: string;
  subjects: Subject[];
}

const tints = [
  'bg-royal-50 text-royal-600',
  'bg-violet-50 text-violet-600',
  'bg-cyan/10 text-cyan',
  'bg-emerald-50 text-emerald-600',
  'bg-amber-50 text-amber-600',
];

const withTints = (names: { name: string; icon: LucideIcon }[]): Subject[] =>
  names.map(({ name, icon }, i) => ({ name, icon, tint: tints[i % tints.length] }));

const levels: Level[] = [
  {
    id: 'kg',
    label: 'Kindergarten',
    range: 'KG 1 – 2',
    icon: Baby,
    blurb: 'Play-based foundations where curiosity comes first.',
    subjects: withTints([
      { name: 'Language & Literacy', icon: Languages },
      { name: 'Numeracy', icon: Pi },
      { name: 'Creative Arts', icon: Palette },
      { name: 'Physical Education', icon: Dumbbell },
      { name: 'Our World Our People', icon: Globe2 },
    ]),
  },
  {
    id: 'lower-primary',
    label: 'Lower Primary',
    range: 'Basic 1 – 3',
    icon: Pencil,
    blurb: 'Building strong reading, writing and number skills.',
    subjects: withTints([
      { name: 'English Language', icon: Languages },
      { name: 'Ghanaian Language', icon: MessageCircle },
      { name: 'Mathematics', icon: Pi },
      { name: 'Our World Our People', icon: Globe2 },
      { name: 'Creative Arts & Design', icon: Palette },
      { name: 'Physical Education', icon: Dumbbell },
    ]),
  },
  {
    id: 'upper-primary',
    label: 'Upper Primary',
    range: 'Basic 4 – 6',
    icon: BookOpen,
    blurb: 'Deeper knowledge across sciences, culture and technology.',
    subjects: withTints([
      { name: 'English Language', icon: Languages },
      { name: 'Ghanaian Language', icon: MessageCircle },
      { name: 'Mathematics', icon: Pi },
      { name: 'Integrated Science', icon: FlaskConical },
      { name: 'Our World Our People', icon: Globe2 },
      { name: 'Religious & Moral Education', icon: Church },
      { name: 'Creative Arts & Design', icon: Palette },
      { name: 'Computing', icon: MonitorSmartphone },
      { name: 'French', icon: MessageCircle },
    ]),
  },
  {
    id: 'jhs',
    label: 'Junior High',
    range: 'Basic 7 – 9 · Common Core',
    icon: School,
    blurb: 'Common core subjects with BECE preparation built in.',
    subjects: withTints([
      { name: 'English Language', icon: Languages },
      { name: 'Mathematics', icon: Pi },
      { name: 'Integrated Science', icon: FlaskConical },
      { name: 'Social Studies', icon: Globe2 },
      { name: 'Ghanaian Language', icon: MessageCircle },
      { name: 'French', icon: MessageCircle },
      { name: 'Religious & Moral Education', icon: Church },
      { name: 'Creative Arts & Design', icon: Palette },
      { name: 'Computing', icon: MonitorSmartphone },
      { name: 'Career Technology', icon: Wrench },
    ]),
  },
];

export function Subjects() {
  const [active, setActive] = useState(levels[0].id);
  const level = levels.find((l) => l.id === active) ?? levels[0];

  return (
    <section id="subjects" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">Subjects</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Explore a World of Knowledge.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Built around Ghana's NaCCA Standards-Based Curriculum for basic schools — from
            kindergarten through junior high — with BECE preparation woven in.
          </p>
        </div>

        {/* level tabs */}
        <div
          className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Basic school levels"
        >
          {levels.map(({ id, label, range, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active === id}
              onClick={() => setActive(id)}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all',
                active === id
                  ? 'border-transparent bg-gradient-royal text-white shadow-glow'
                  : 'border-navy-100 bg-white text-navy-600 hover:border-royal-200 hover:text-royal-600'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              <span
                className={cn(
                  'hidden text-[11px] font-medium sm:inline',
                  active === id ? 'text-white/75' : 'text-navy-400'
                )}
              >
                {range}
              </span>
            </button>
          ))}
        </div>

        {/* active level */}
        <div key={level.id} className="animate-fade-up mt-10">
          <div className="mx-auto max-w-2xl rounded-2xl border border-royal-100 bg-gradient-royal-soft p-5 text-center">
            <p className="font-display text-base font-bold text-navy-800">
              {level.label}{' '}
              <span className="font-semibold text-royal-600">({level.range})</span>
            </p>
            <p className="mt-1 text-sm text-navy-500">{level.blurb}</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {level.subjects.map(({ icon: Icon, name, tint }) => (
              <div
                key={name}
                className="group flex flex-col items-center rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-soft transition-all hover:-translate-y-1 hover:border-royal-200 hover:shadow-lift"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${tint} transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-navy-800">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="flex items-center gap-2 text-center text-xs text-navy-400">
            <GraduationCap className="h-4 w-4 text-royal-400" />
            NaCCA-aligned basic school curriculum (KG – Basic 9) · BECE preparation · Senior
            High School levels coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
