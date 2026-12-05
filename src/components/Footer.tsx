import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { Logo } from '@/components/Logo';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'Students', to: '/students' },
  { label: 'Subjects', to: '/#subjects' },
  { label: 'About Us', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Privacy Policy', to: '/#privacy' },
  { label: 'Terms of Service', to: '/#terms' },
];

const socials = [
  { icon: Twitter, label: 'X (Twitter)' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-200">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo onDark />
            <p className="mt-3 font-display text-sm font-semibold text-white">
              Intelligent Teaching. Limitless Learning.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
              An intelligent digital ecosystem that empowers teachers to teach more effectively
              and helps students learn more efficiently.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-royal-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  {l.to.startsWith('/#') ? (
                    <a href={l.to} className="text-sm text-navy-300 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  ) : (
                    <Link to={l.to} className="text-sm text-navy-300 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-navy-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span>hello@novakora.io</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span>Accra, Ghana — serving educators worldwide</span>
              </li>
            </ul>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs leading-relaxed text-navy-300">
                Curriculum aligned with Ghana's NaCCA standards, with BECE and WASSCE
                preparation built in.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} NOVAKORA. All rights reserved.</p>
          <p>NOVAKORA EDU — Intelligent Teaching. Limitless Learning.</p>
        </div>
      </div>
    </footer>
  );
}
