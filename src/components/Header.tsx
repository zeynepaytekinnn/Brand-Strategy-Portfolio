import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#selected-work', label: 'Work' },
    { href: '#curriculum-vitae', label: 'Curriculum Vitae' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="w-full border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-xl md:text-2xl font-semibold text-light-on-surface tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
        >
          {PORTFOLIO_PROFILE.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center p-2 rounded border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-[13px] font-semibold uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-primary py-1.5"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
