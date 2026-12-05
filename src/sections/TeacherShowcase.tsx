import { ArrowRight, BookOpen, Laptop, Users } from 'lucide-react';
import { media } from '@/lib/media';

export function TeacherShowcase() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">The teacher experience</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Empowering Teachers to Do More.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-500">
            The best technology does not replace a great teacher. It gives them more time for
            the human work — guiding, encouraging and helping every learner find their way.
          </p>
          <div className="mt-7 space-y-4">
            {[
              { icon: BookOpen, label: 'Prepare with confidence', text: 'Turn a curriculum objective into a clear lesson plan.' },
              { icon: Laptop, label: 'Use technology naturally', text: 'Bring digital tools into the classroom without the complexity.' },
              { icon: Users, label: 'Focus on every learner', text: 'Spend less time on admin and more time with your students.' },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-800">{label}</p>
                  <p className="mt-0.5 text-sm text-navy-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="/teachers" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-royal-600 hover:text-royal-700">
            Explore the teacher portal <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <figure className="group relative mt-8 overflow-hidden rounded-3xl sm:mt-14">
            <img src={media.teacherAfrican} alt="Teacher preparing with a tablet in front of a mathematics classroom" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-navy-800/80 px-3 py-2.5 text-xs font-semibold text-white backdrop-blur">
              Prepare with confidence.
            </figcaption>
          </figure>
          <div className="space-y-4">
            <figure className="group relative overflow-hidden rounded-3xl">
              <img src={media.teacherClassroom} alt="Teacher reading with a group of attentive primary students" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-navy-800/80 px-3 py-2.5 text-xs font-semibold text-white backdrop-blur">
                Teach with joy.
              </figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-3xl">
              <img src={media.teacherMath} alt="Teacher explaining a mathematics problem on a classroom board" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-navy-800/80 px-3 py-2.5 text-xs font-semibold text-white backdrop-blur">
                Make ideas click.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
