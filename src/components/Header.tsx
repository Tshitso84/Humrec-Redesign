import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageSquare, Phone, X } from 'lucide-react';
import { COMPANY_META, QuoteDrawerOptions } from '../data/humrecData';

interface HeaderProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
}

const NAV_LINKS = [
  { to: '/courses', label: 'Courses' },
  { to: '/accreditations', label: 'Accreditations' },
  { to: '/corporate', label: 'Corporate On-Site' },
  { to: '/compliance-pack', label: 'Compliance Pack' },
  { to: '/locations', label: 'Locations' },
  { to: '/contact', label: 'Contact' },
] as const;

export function Header({ onOpenQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = `https://wa.me/${COMPANY_META.whatsappNumber}?text=${encodeURIComponent(
    'Hello Humrec Training Desk, we would like to inquire about workplace training.',
  )}`;

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full bg-surface/92 backdrop-blur-md border-b border-outline transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 min-h-[72px] flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1 shrink-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Humrec_Logo_36b7965d.png`}
            alt="Humrec Human Resource Training Centre logo"
            className="w-12 h-12 object-contain shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-headline text-title-lg text-on-surface leading-none whitespace-nowrap">
              {COMPANY_META.brand}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-subtle tabular-nums mt-0.5 whitespace-nowrap">
              {COMPANY_META.established}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1.5 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-on-surface font-semibold after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent after:rounded-full'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={COMPANY_META.phoneHref}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-accent-hover tabular-nums px-2 py-2 rounded shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
            <span>{COMPANY_META.phoneDisplay}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <MessageSquare className="w-[17px] h-[17px] text-verified" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change font-label text-label-lg font-semibold cursor-pointer"
          >
            Request a Quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-outline bg-surface px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `min-h-[44px] flex items-center px-3 rounded font-label text-label-lg ${
                  isActive
                    ? 'bg-surface-container text-on-surface font-semibold'
                    : 'text-on-surface-muted hover:bg-surface-container-low hover:text-on-surface'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center px-3 rounded font-label text-label-lg ${
                    isActive
                      ? 'bg-surface-container text-on-surface font-semibold'
                      : 'text-on-surface-muted hover:bg-surface-container-low hover:text-on-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
