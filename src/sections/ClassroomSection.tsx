import { GraduationCap, Heart, Laptop, Sparkles } from 'lucide-react';
import { FlipCard } from '@/components/ClassroomShowcase';

const cards = [
  {
    variant: 'teacher' as const,
    label: 'In the classroom',
    title: 'Teachers teach with joy',
    back: 'Preparation that takes minutes means more time doing what they love — teaching.',
    animation: 'animate-flip-float',
    offset: 'lg:translate-y-6',
  },
  {
    variant: 'pupils' as const,
    label: 'Lower primary',
    title: 'Pupils love to learn',
    back: 'Interactive basic-school lessons keep young learners engaged and eager to participate.',
    animation: 'animate-flip-float-alt',
    offset: 'lg:-translate-y-2',
  },
  {
    variant: 'tutor' as const,
    label: 'Planning made easy',
    title: 'Lesson prep in minutes',
    back: 'AI tools draft NaCCA-aligned plans and materials, ready for the teacher to refine.',
    animation: 'animate-flip-float',
    offset: 'lg:translate-y-4',
  },
  {
    variant: 'group' as const,
    label: 'Every school day',
    title: 'Confident young minds',
    back: 'Practice, quizzes and streaks make progress something pupils can see and celebrate.',
    animation: 'animate-flip-float-alt',
    offset: 'lg:-translate-y-4',
  },
];

export function ClassroomSection() {
  return (
    <section className="overflow-hidden bg-navy-50/60 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">
            For every basic school classroom
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Happy Teachers. Excited Pupils.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            From kindergarten to junior high, NOVAKORA EDU supports the people at the heart of
            the classroom — hover or watch the cards flip to see how.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.title} className={c.offset}>
              <FlipCard
                variant={c.variant}
                label={c.label}
                title={c.title}
                back={c.back}
                animation={c.animation}
                className="h-52"
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
          {[
            { icon: GraduationCap, text: 'KG to Basic 9 coverage' },
            { icon: Laptop, text: 'Works on school and home devices' },
            { icon: Heart, text: 'Built with Ghanaian educators' },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center justify-center gap-2.5 rounded-xl border border-navy-100 bg-white px-4 py-3.5 shadow-soft"
            >
              <Icon className="h-4 w-4 shrink-0 text-royal-600" />
              <span className="text-sm font-semibold text-navy-700">{text}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-navy-400">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          Illustrated scenes representing the NOVAKORA EDU community — real photos coming soon.
        </p>
      </div>
    </section>
  );
}
