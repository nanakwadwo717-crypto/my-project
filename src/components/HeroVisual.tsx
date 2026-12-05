import {
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Users,
  BookOpen,
  BarChart3,
  PlayCircle,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { media } from '@/lib/media';

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      {/* lead learning photograph */}
      <div className="absolute -right-5 -top-10 z-0 h-[190px] w-[270px] rotate-3 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-lift sm:-right-8 sm:h-[220px] sm:w-[310px]">
        <img
          src={media.heroStudent}
          alt="Student learning with a laptop"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-royal-600/40 via-transparent to-violet-600/35" />
        <span className="absolute bottom-3 left-3 rounded-full bg-navy-800/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
          Learning, reimagined
        </span>
      </div>

      {/* main dashboard card */}
      <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-lift backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="ml-3 text-xs font-medium text-white/70">novakora.edu / dashboard</span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-semibold text-white">Today's Class</p>
              <p className="text-xs text-white/60">Integrated Science · Year 8</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan/20 px-2.5 py-1 text-[11px] font-semibold text-cyan">
              <Sparkles className="h-3 w-3" /> AI ready
            </span>
          </div>

          {/* lesson progress rows */}
          <div className="space-y-2.5">
            {[
              { icon: BookOpen, label: 'Photosynthesis — Lesson Plan', pct: 92, tint: 'bg-royal-400' },
              { icon: FileText, label: 'Worksheet: Food Chains', pct: 78, tint: 'bg-violet-400' },
              { icon: PlayCircle, label: 'Interactive Quiz Preview', pct: 64, tint: 'bg-cyan' },
            ].map(({ icon: Icon, label, pct, tint }) => (
              <div key={label} className="rounded-xl bg-white/8 p-3">
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-cyan" />
                    {label}
                  </span>
                  <span className="font-semibold text-white">{pct}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div className={cn('h-full rounded-full', tint)} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* mini stat row */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'Students', value: '128', icon: Users },
              { label: 'Avg. Score', value: '84%', icon: TrendingUp },
              { label: 'Resources', value: '36', icon: BarChart3 },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl bg-white/8 p-3 text-center">
                <Icon className="mx-auto h-4 w-4 text-violet-300" />
                <p className="mt-1 font-display text-base font-bold text-white">{value}</p>
                <p className="text-[10px] uppercase tracking-wide text-white/55">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating card: AI generation */}
      <div className="absolute -left-4 top-16 z-20 w-[220px] animate-float-slow rounded-xl border border-navy-100 bg-white p-3.5 shadow-lift sm:-left-10">
        <div className="flex items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-royal text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-navy-800">Resource generated</p>
            <p className="mt-0.5 text-[11px] leading-snug text-navy-500">
              " ecosystems worksheet" — 12 questions, mark scheme included
            </p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
          <CheckCircle2 className="h-3.5 w-3.5" /> Ready to assign
        </div>
      </div>

      {/* floating card: student online */}
      <div className="absolute -right-3 bottom-20 z-20 w-[200px] animate-float-slower rounded-xl border border-navy-100 bg-white p-3.5 shadow-lift sm:-right-8">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-display text-xs font-bold text-violet-700">
              AK
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-navy-800">Ama K. is learning</p>
            <p className="text-[11px] text-navy-500">Algebra Basics · 24 min</p>
          </div>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-navy-100">
          <div className="h-full w-3/4 rounded-full bg-gradient-royal" />
        </div>
      </div>

      {/* floating stat chip */}
      <div className="absolute -bottom-4 left-8 z-20 flex items-center gap-2 rounded-full border border-navy-100 bg-white px-3.5 py-2 shadow-lift">
        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
        <span className="text-xs font-semibold text-navy-800">+18% engagement</span>
      </div>

      {/* soft glow accents */}
      <div className="absolute -right-8 -top-8 -z-0 h-40 w-40 rounded-full bg-violet-500/30 blur-3xl" />
      <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-royal-500/30 blur-3xl" />
    </div>
  );
}
