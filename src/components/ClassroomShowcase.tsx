import { cn } from '@/lib/utils';

/* Illustrated "photo" scenes — hand-built SVG illustrations of teachers and
   primary pupils, used in place of stock photography. Each card floats and
   flips in 3D to reveal a caption on the back. */

function SkyScene({ variant }: { variant: 'teacher' | 'pupils' | 'tutor' | 'group' }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-hidden="true">
      {/* background */}
      <rect width="320" height="200" fill={variant === 'pupils' || variant === 'group' ? '#EFF5FF' : '#F3F1FE'} />
      <circle cx="270" cy="34" r="46" fill="#DBE8FE" opacity="0.7" />
      <circle cx="40" cy="170" r="60" fill="#E9E4FC" opacity="0.6" />
      {/* board */}
      <rect x="90" y="26" width="140" height="76" rx="8" fill="#101B36" />
      <rect x="100" y="36" width="66" height="6" rx="3" fill="#38BDF8" opacity="0.9" />
      <rect x="100" y="50" width="98" height="5" rx="2.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="100" y="62" width="84" height="5" rx="2.5" fill="#FFFFFF" opacity="0.4" />
      <path d="M208 46 l14 -8 M222 38 l-14 -8" stroke="#8065E8" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <circle cx="215" cy="38" r="7" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
      {/* floor line */}
      <rect x="0" y="168" width="320" height="32" fill="#E6ECF6" />

      {variant === 'teacher' && (
        <g>
          {/* teacher standing at board */}
          <circle cx="160" cy="72" r="13" fill="#8D5524" />
          <path d="M147 70 q13 -18 26 0 q-2 -12 -13 -12 q-11 0 -13 12z" fill="#17233B" />
          <path d="M140 132 q0 -46 20 -46 q20 0 20 46z" fill="#2563EB" />
          <rect x="150" y="118" width="7" height="30" rx="3.5" fill="#17233B" />
          <rect x="163" y="118" width="7" height="30" rx="3.5" fill="#17233B" />
          <path d="M180 96 l20 -18" stroke="#8D5524" strokeWidth="7" strokeLinecap="round" />
          <circle cx="204" cy="74" r="4" fill="#38BDF8" />
          {/* smile */}
          <path d="M155 76 q5 5 10 0" stroke="#FFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="155" cy="69" r="1.6" fill="#17233B" />
          <circle cx="165" cy="69" r="1.6" fill="#17233B" />
        </g>
      )}

      {variant === 'tutor' && (
        <g>
          {/* teacher seated with laptop */}
          <circle cx="150" cy="80" r="13" fill="#8D5524" />
          <path d="M137 78 q13 -18 26 0 q-2 -12 -13 -12 q-11 0 -13 12z" fill="#4A34A0" />
          <path d="M130 134 q0 -40 20 -40 q20 0 20 40z" fill="#8065E8" />
          <rect x="158" y="108" width="34" height="4" rx="2" fill="#8D5524" />
          <path d="M186 100 l22 8 v18 h-26 v-22z" fill="#17233B" />
          <rect x="184" y="124" width="30" height="4" rx="2" fill="#38BDF8" />
          {/* floating ai sparkles */}
          <path d="M232 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#38BDF8" />
          <path d="M76 60 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5z" fill="#8065E8" />
          <path d="M155 76 q5 5 10 0" stroke="#FFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="145" cy="77" r="1.6" fill="#17233B" />
          <circle cx="155" cy="77" r="1.6" fill="#17233B" />
        </g>
      )}

      {variant === 'pupils' && (
        <g>
          {/* two pupils at desks, raising hands */}
          {[
            { x: 112, shirt: '#2563EB', hand: true },
            { x: 196, shirt: '#8065E8', hand: false },
          ].map(({ x, shirt, hand }) => (
            <g key={x}>
              {hand && <path d={`M${x - 22} 122 q-6 -14 2 -22`} stroke="#8D5524" strokeWidth="7" strokeLinecap="round" fill="none" />}
              <circle cx={x} cy="102" r="12" fill="#8D5524" />
              <path d={`M${x - 12} 100 q12 -16 24 0 q-2 -11 -12 -11 q-10 0 -12 11z`} fill="#17233B" />
              <path d={`M${x - 16} 150 q0 -34 16 -34 q16 0 16 34z`} fill={shirt} />
              <path d={`M${x - 5} 106 q5 5 10 0`} stroke="#FFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              {/* desk */}
              <rect x={x - 30} y="150" width="60" height="6" rx="3" fill="#C9D6EC" />
              <rect x={x - 26} y="156" width="5" height="14" fill="#C9D6EC" />
              <rect x={x + 21} y="156" width="5" height="14" fill="#C9D6EC" />
            </g>
          ))}
          {/* raised pencil */}
          <rect x="86" y="92" width="4" height="14" rx="2" fill="#F59E0B" transform="rotate(-20 88 99)" />
        </g>
      )}

      {variant === 'group' && (
        <g>
          {/* three happy pupils, arms up */}
          {[
            { x: 96, shirt: '#2563EB' },
            { x: 160, shirt: '#F59E0B' },
            { x: 224, shirt: '#8065E8' },
          ].map(({ x, shirt }) => (
            <g key={x}>
              <path d={`M${x - 20} 122 q-8 -16 0 -26`} stroke="#8D5524" strokeWidth="6.5" strokeLinecap="round" fill="none" />
              <path d={`M${x + 20} 122 q8 -16 0 -26`} stroke="#8D5524" strokeWidth="6.5" strokeLinecap="round" fill="none" />
              <circle cx={x} cy="104" r="12" fill="#8D5524" />
              <path d={`M${x - 12} 102 q12 -16 24 0 q-2 -11 -12 -11 q-10 0 -12 11z`} fill="#17233B" />
              <path d={`M${x - 16} 152 q0 -34 16 -34 q16 0 16 34z`} fill={shirt} />
              <path d={`M${x - 5} 108 q5 5 10 0`} stroke="#FFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* confetti */}
          <circle cx="70" cy="70" r="3" fill="#38BDF8" />
          <circle cx="252" cy="64" r="3" fill="#F59E0B" />
          <path d="M160 48 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5z" fill="#8065E8" />
        </g>
      )}
    </svg>
  );
}

interface FlipCardProps {
  variant: 'teacher' | 'pupils' | 'tutor' | 'group';
  title: string;
  back: string;
  className?: string;
  animation?: string;
  label: string;
}

export function FlipCard({ variant, title, back, className, animation = 'animate-flip-float', label }: FlipCardProps) {
  return (
    <div className={cn('group [perspective:1200px]', className)}>
      <div
        className={cn(
          'relative h-full w-full rounded-2xl [transform-style:preserve-3d]',
          animation
        )}
      >
        {/* front — the illustrated scene */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-lift [backface-visibility:hidden]">
          <SkyScene variant={variant} />
          <span className="absolute bottom-2.5 left-3 rounded-full bg-navy-800/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {label}
          </span>
        </div>
        {/* back — caption */}
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-royal-100 bg-gradient-royal-soft p-5 text-center shadow-lift [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <p className="font-display text-sm font-bold text-navy-800">{title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-navy-500">{back}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
