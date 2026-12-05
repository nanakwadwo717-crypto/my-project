import { UserPlus, MousePointerClick, Sparkles, BookMarked, Compass, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const tracks = [
  {
    audience: 'For Teachers',
    icon: BookMarked,
    accent: 'royal' as const,
    steps: [
      { icon: UserPlus, title: 'Create an account', text: 'Set up your educator profile in under two minutes.' },
      { icon: MousePointerClick, title: 'Select a teaching tool', text: 'Choose the lesson planner, materials generator, assessments and more.' },
      { icon: Sparkles, title: 'Generate and customise', text: 'Produce curriculum-aligned resources, then refine them to fit your class.' },
    ],
  },
  {
    audience: 'For Students',
    icon: Compass,
    accent: 'violet' as const,
    steps: [
      { icon: UserPlus, title: 'Create an account', text: 'Tell us your level and the subjects you are working towards.' },
      { icon: MousePointerClick, title: 'Choose a subject or topic', text: 'Pick up where class left off, or explore something new.' },
      { icon: TrendingUp, title: 'Learn, practise and track', text: 'Interactive lessons, instant practice and visible progress.' },
    ],
  },
];

export function HowItWorks() {
  return (
    <section className="bg-navy-800 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">How it works</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Up and Running in Three Steps.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {tracks.map(({ audience, icon: AudienceIcon, accent, steps }) => (
            <div
              key={audience}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm lg:p-9"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-xl text-white',
                    accent === 'royal' ? 'bg-royal-500' : 'bg-violet-500'
                  )}
                >
                  <AudienceIcon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-white">{audience}</h3>
              </div>
              <ol className="mt-7 space-y-6">
                {steps.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="relative flex gap-4">
                    {i < steps.length - 1 && (
                      <span
                        className={cn(
                          'absolute left-[19px] top-11 h-[calc(100%-8px)] w-px',
                          accent === 'royal' ? 'bg-royal-500/40' : 'bg-violet-400/40'
                        )}
                      />
                    )}
                    <span
                      className={cn(
                        'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-white',
                        accent === 'royal'
                          ? 'border-royal-400/50 bg-royal-500/20'
                          : 'border-violet-400/50 bg-violet-500/20'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        <span className="mr-1.5 text-white/50">{i + 1}.</span>
                        {title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-navy-300">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
