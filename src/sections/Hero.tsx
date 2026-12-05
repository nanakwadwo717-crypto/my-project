import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { HeroVisual } from '@/components/HeroVisual';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-800">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="container-site relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            THE FUTURE OF EDUCATION IS HERE
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Teach Smarter.
            <br />
            <span className="text-gradient">Learn Without Limits.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg">
            Discover a smarter way to teach and learn. NOVAKORA EDU empowers teachers with
            intelligent teaching tools and gives students access to interactive learning
            experiences, personalised guidance and academic resources.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/teachers"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-800 shadow-lift transition-transform hover:scale-[1.02] active:scale-95"
            >
              Explore Teacher Tools
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/students"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-royal px-6 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-95"
            >
              Start Learning
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-navy-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan" /> Built for educators
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-cyan" /> Designed for learners
            </span>
            <span>Powered by innovation</span>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:150ms] lg:pl-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
