import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  markOnly?: boolean;
  onDark?: boolean;
}

export function Logo({ className, markOnly = false, onDark = false }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0"
        role="img"
        aria-label="NOVAKORA EDU logo"
      >
        <defs>
          <linearGradient id="nova-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#8065E8" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#nova-grad)" />
        <path
          d="M12 29V11l16 18V11"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="20" cy="20" r="2.6" fill="#FFFFFF" />
        <circle cx="28" cy="11.6" r="2" fill="#38BDF8" />
      </svg>
      {!markOnly && (
        <span
          className={cn(
            'font-display font-extrabold tracking-tight leading-none',
            onDark ? 'text-white' : 'text-navy-800'
          )}
        >
          <span className="text-lg">NOVAKORA</span>{' '}
          <span className={cn('text-lg font-semibold', onDark ? 'text-cyan' : 'text-royal-600')}>
            EDU
          </span>
        </span>
      )}
    </span>
  );
}
