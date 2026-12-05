import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, BookOpen } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'For Teachers', to: '/teachers' },
  { label: 'For Students', to: '/students' },
  { label: 'Subjects', to: '/#subjects' },
  { label: 'Features', to: '/#features' },
  { label: 'About', to: '/#about' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors hover:text-royal-600',
      isActive ? 'text-royal-600' : 'text-navy-600'
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-white/95 backdrop-blur transition-shadow',
        scrolled ? 'border-b border-navy-100 shadow-soft' : 'border-b border-transparent'
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link to="/" aria-label="NOVAKORA EDU home" onClick={() => window.scrollTo({ top: 0 })}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            if (item.to.startsWith('/#')) {
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => {
                    const id = item.to.slice(2);
                    if (location.pathname !== '/') {
                      window.location.href = `/#${id}`;
                    } else {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-sm font-medium text-navy-600 transition-colors hover:text-royal-600"
                >
                  {item.label}
                </button>
              );
            }
            return (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/signin"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50"
          >
            Sign In
          </Link>
          <Link
            to="/signin?mode=signup"
            className="rounded-lg bg-gradient-royal px-4 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-700 hover:bg-navy-50 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            {navItems.map((item) =>
              item.to.startsWith('/#') ? (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    const id = item.to.slice(2);
                    if (location.pathname !== '/') {
                      window.location.href = `/#${id}`;
                    } else {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-navy-700 hover:bg-navy-50"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy-700 hover:bg-navy-50"
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-3 flex flex-col gap-2 border-t border-navy-100 pt-4">
              <Link
                to="/signin"
                className="rounded-lg border border-navy-200 px-4 py-2.5 text-center text-sm font-semibold text-navy-700"
              >
                Sign In
              </Link>
              <Link
                to="/signin?mode=signup"
                className="rounded-lg bg-gradient-royal px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/teachers"
                className="flex items-center justify-center gap-2 rounded-lg bg-royal-50 px-3 py-2.5 text-sm font-semibold text-royal-700"
              >
                <GraduationCap className="h-4 w-4" /> Teacher Portal
              </Link>
              <Link
                to="/students"
                className="flex items-center justify-center gap-2 rounded-lg bg-violet-50 px-3 py-2.5 text-sm font-semibold text-violet-700"
              >
                <BookOpen className="h-4 w-4" /> Student Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
