import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function CtaBand() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-royal px-8 py-14 text-center shadow-lift lg:py-16">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Teach Smarter and Learn Without Limits?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Join the educators and learners shaping the future of education with NOVAKORA EDU.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/teachers"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-800 transition-transform hover:scale-[1.02] active:scale-95"
              >
                For Teachers
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/students"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-transform hover:scale-[1.02] active:scale-95"
              >
                For Students
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
