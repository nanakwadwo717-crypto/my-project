import { Target, Eye, HeartHandshake, Globe2, Sparkles, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: Globe2,
    title: 'Accessible everywhere',
    text: 'Quality educational support should not depend on postcode or pocket. We design for every learner.',
  },
  {
    icon: Sparkles,
    title: 'Intelligent by design',
    text: 'AI handles the repetitive work so teachers can focus on inspiring, and students on understanding.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted and grounded',
    text: 'Curriculum-aligned content, transparent tools and a platform built with educators, not just for them.',
  },
];

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-royal-600">About us</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
              Rethinking the Future of Education.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-500">
              NOVAKORA EDU exists to make quality education more accessible, improve teaching
              efficiency and support personalised learning through technology. We believe a
              well-supported teacher transforms a classroom — and a well-guided student
              transforms their future.
            </p>
            <div className="mt-8 space-y-5">
              <div className="rounded-2xl border border-royal-100 bg-royal-50/60 p-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-royal-600">
                  <Target className="h-4 w-4" /> Our Mission
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-navy-700">
                  "To empower educators and learners through intelligent, accessible and
                  innovative educational technology."
                </p>
              </div>
              <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-600">
                  <Eye className="h-4 w-4" /> Our Vision
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-navy-700">
                  "To become a trusted global platform transforming the way the world teaches
                  and learns."
                </p>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-5 sm:grid-cols-2 lg:mt-14">
            <div className="rounded-2xl bg-navy-800 p-7 text-white sm:col-span-2">
              <HeartHandshake className="h-8 w-8 text-cyan" />
              <p className="mt-4 font-display text-xl font-bold">
                A NOVAKORA brand commitment
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-200">
                NOVAKORA EDU is part of the NOVAKORA family — built to the same standard of
                innovation, craftsmanship and trust across everything we create.
              </p>
            </div>
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft"
              >
                <Icon className="h-6 w-6 text-royal-600" />
                <h3 className="mt-3 font-display text-base font-bold text-navy-800">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
