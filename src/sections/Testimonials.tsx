import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Lesson planning that used to take my Sunday evenings now takes minutes. I walk into class with materials I am proud of.',
    role: 'Demonstration testimonial — Science teacher',
  },
  {
    quote:
      'The AI tutor explains things the way a patient friend would. I finally stopped being afraid of algebra.',
    role: 'Demonstration testimonial — BECE candidate',
  },
  {
    quote:
      'Our department produces consistent, curriculum-aligned assessments across every class. The marking guides alone are worth it.',
    role: 'Demonstration testimonial — Head of Department',
  },
];

export function Testimonials() {
  return (
    <section className="bg-navy-50/60 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">Testimonials</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            What Educators and Learners Can Expect.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            The examples below are clearly labelled demonstrations that illustrate the
            experience NOVAKORA EDU is building towards. Real stories will replace them as our
            community grows.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.quote}
              className="flex flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <Quote className="h-6 w-6 text-royal-200" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">
                "{t.quote}"
              </blockquote>
              <div className="mt-5 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <figcaption className="mt-3 border-t border-navy-100 pt-3 text-xs font-semibold text-navy-500">
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
