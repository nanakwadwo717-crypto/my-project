import { ArrowRight, BookOpen, FlaskConical, Laptop, Users } from 'lucide-react';
import { media } from '@/lib/media';

const moments = [
  { image: media.studentMath, title: 'Explore New Ideas.', text: 'Make every question a starting point.', icon: BookOpen, className: 'md:col-span-2' },
  { image: media.studentClassroom, title: 'Learn Together.', text: 'Share thinking, compare ideas and grow.', icon: Users, className: '' },
  { image: media.studentDigital, title: 'Discover Your Potential.', text: 'Bring digital learning into your study routine.', icon: Laptop, className: '' },
  { image: media.studentScience, title: 'Build Your Future.', text: 'Turn curiosity into practical understanding.', icon: FlaskConical, className: 'md:col-span-2' },
];

export function StudentExperience() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-royal-600">The student experience</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
              Learning Is Better Together.
            </h2>
            <p className="mt-4 text-base text-navy-500">
              Real classrooms are full of conversation, experiments and moments of discovery.
              NOVAKORA EDU brings that same energy into every learner's journey.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Built for curious minds
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {moments.map(({ image, title, text, icon: Icon, className }) => (
            <figure key={title} className={`group relative min-h-[240px] overflow-hidden rounded-3xl ${className}`}>
              <img
                src={image}
                alt={title.replace('.', '') + ' in a real educational setting'}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-cyan backdrop-blur">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm text-white/75">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#subjects" className="inline-flex items-center gap-2 text-sm font-bold text-royal-600 hover:text-royal-700">
            Explore basic-school subjects <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
