import { Link } from 'react-router-dom';
import { ExternalLink, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_META, PolicyType, QuoteDrawerOptions } from '../data/humrecData';

interface SiteFooterProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
  onOpenPolicy: (type: PolicyType) => void;
}

export function SiteFooter({ onOpenQuote, onOpenPolicy }: SiteFooterProps) {
  return (
    <>
      <footer
        id="footer"
        className="bg-pattern-footer text-on-primary pt-16 pb-10 border-t border-secondary-dark"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-secondary-dark">
            <div className="flex flex-col gap-3">
              <Link to="/" className="flex items-center gap-3 self-start">
                <div className="w-12 h-12 rounded bg-surface p-0.5 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/aistudio/Humrec_Logo_36b7965d.png"
                    alt="Humrec Human Resource Training Centre logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-headline text-title-lg font-semibold text-on-primary leading-none">
                    {COMPANY_META.brand}
                  </span>
                  <span className="font-mono text-mono-sm text-outline-strong tabular-nums mt-1">
                    {COMPANY_META.established}
                  </span>
                </div>
              </Link>
              <p className="font-body text-body-sm text-outline">
                Humrec Human Resource Training Centre delivers accredited workplace health, safety,
                operator, and dangerous-goods training across Gauteng and the Vaal Triangle.
              </p>
              <div className="font-mono text-mono-sm text-outline-strong tabular-nums pt-1 flex flex-col gap-1">
                <span>Reg: {COMPANY_META.reg}</span>
                <span>VAT: {COMPANY_META.vat}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-label text-label-lg font-semibold text-on-primary">Training</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-outline">
                <li>
                  <Link to="/courses" className="hover:text-on-primary">
                    All Courses
                  </Link>
                </li>
                <li>
                  <Link to="/corporate" className="hover:text-on-primary">
                    On-Site Corporate
                  </Link>
                </li>
                <li>
                  <Link to="/courses?category=Operator+Training" className="hover:text-on-primary">
                    Operator Licensing
                  </Link>
                </li>
                <li>
                  <Link to="/courses?category=Refresher" className="hover:text-on-primary">
                    Refresher Courses
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-label text-label-lg font-semibold text-on-primary">Compliance</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-outline">
                <li>
                  <Link to="/accreditations" className="hover:text-on-primary">
                    Accreditations
                  </Link>
                </li>
                <li>
                  <Link to="/compliance-pack" className="hover:text-on-primary">
                    Procurement Pack
                  </Link>
                </li>
                <li>
                  <Link to="/locations" className="hover:text-on-primary">
                    Campus Venues
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-on-primary">
                    Training Desk
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-label text-label-lg font-semibold text-on-primary">
                Direct Desk
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-outline tabular-nums">
                <li>
                  <a href={`mailto:${COMPANY_META.emailTraining}`} className="hover:text-on-primary">
                    {COMPANY_META.emailTraining}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY_META.emailQuotes}`} className="hover:text-on-primary">
                    {COMPANY_META.emailQuotes}
                  </a>
                </li>
                <li>
                  <a href={COMPANY_META.phoneHref} className="hover:text-on-primary">
                    {COMPANY_META.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${COMPANY_META.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-primary inline-flex items-center gap-1.5"
                  >
                    <span>WhatsApp Chat</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-body text-body-sm text-outline-strong">
            <p className="tabular-nums">
              © 2026 Humrec Human Resource Training Centre. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="hover:text-on-primary underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="hover:text-on-primary underline underline-offset-4 cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('popia')}
                className="hover:text-on-primary underline underline-offset-4 cursor-pointer"
              >
                POPIA Notice
              </button>
            </div>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline px-3 py-2 grid grid-cols-3 gap-2">
        <a
          href={COMPANY_META.phoneHref}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded border border-outline-strong bg-surface text-on-surface font-label text-label-lg font-semibold"
        >
          <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${COMPANY_META.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded border border-outline-strong bg-surface text-on-surface font-label text-label-lg font-semibold"
        >
          <MessageSquare className="w-[17px] h-[17px] text-verified" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenQuote()}
          className="min-h-[44px] inline-flex items-center justify-center rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold cursor-pointer"
        >
          Get Quote
        </button>
      </div>
    </>
  );
}
