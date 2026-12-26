import { Mail, MessageSquare, Phone } from 'lucide-react';
import {
  CAMPUS_LOCATIONS,
  COMPANY_META,
  QuoteDrawerOptions,
  SavedRenewalRecord,
} from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';
import { RenewalTrackerSection } from '../components/RenewalTrackerSection';

interface ContactPageProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
  onRegisterRenewal: (record: SavedRenewalRecord) => void;
}

export function ContactPage({ onOpenQuote, onRegisterRenewal }: ContactPageProps) {
  const whatsappHref = `https://wa.me/${COMPANY_META.whatsappNumber}?text=${encodeURIComponent(
    'Hello Humrec Training Desk, we would like to discuss workplace safety training.',
  )}`;

  return (
    <>
      <PageBanner
        breadcrumb="Contact"
        kicker="Direct Training & Quote Desk"
        title="Speak With Our Training Coordinators"
        description="Response within 1 business day for group quotes, on-site scheduling, operator recertification, and vendor onboarding requests."
        actions={
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold whitespace-nowrap cursor-pointer"
          >
            Open Quote Request Form
          </button>
        }
      />

      <section className="bg-pattern-drafting py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={COMPANY_META.phoneHref}
              className="bg-surface border border-outline rounded-lg p-6 shadow-sm hover:border-primary transition-colors flex flex-col gap-3"
            >
              <Phone className="w-6 h-6 text-accent-hover" aria-hidden="true" />
              <h2 className="font-headline text-title-lg font-semibold text-on-surface">
                Call Training Desk
              </h2>
              <p className="font-mono text-body-md text-on-surface tabular-nums">
                {COMPANY_META.phoneDisplay}
              </p>
              <span className="font-body text-body-sm text-on-surface-muted">
                Direct scheduling for Waldrift, Germiston &amp; on-site teams.
              </span>
            </a>

            <a
              href={`mailto:${COMPANY_META.emailQuotes}`}
              className="bg-surface border border-outline rounded-lg p-6 shadow-sm hover:border-primary transition-colors flex flex-col gap-3"
            >
              <Mail className="w-6 h-6 text-accent-hover" aria-hidden="true" />
              <h2 className="font-headline text-title-lg font-semibold text-on-surface">
                Email Quotes &amp; Bookings
              </h2>
              <p className="font-mono text-body-md text-on-surface">{COMPANY_META.emailQuotes}</p>
              <span className="font-body text-body-sm text-on-surface-muted">
                General enquiries: {COMPANY_META.emailTraining}
              </span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface border border-outline rounded-lg p-6 shadow-sm hover:border-primary transition-colors flex flex-col gap-3"
            >
              <MessageSquare className="w-6 h-6 text-verified" aria-hidden="true" />
              <h2 className="font-headline text-title-lg font-semibold text-on-surface">
                WhatsApp Quote Desk
              </h2>
              <p className="font-mono text-body-md text-on-surface tabular-nums">
                {COMPANY_META.phoneDisplay}
              </p>
              <span className="font-body text-body-sm text-on-surface-muted">
                Fast replies for urgent recertification or shift dates.
              </span>
            </a>
          </div>

          <div className="bg-surface border border-outline rounded-lg p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAMPUS_LOCATIONS.map((campus) => (
              <div key={campus.id} className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm font-semibold text-on-surface-subtle uppercase">
                  {campus.badge}
                </span>
                <h3 className="font-headline text-title-lg font-semibold text-on-surface">
                  {campus.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">{campus.address}</p>
                <p className="font-mono text-mono-sm text-on-surface-subtle tabular-nums pt-1">
                  Reg: {COMPANY_META.reg} · VAT: {COMPANY_META.vat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RenewalTrackerSection onRegisterRenewal={onRegisterRenewal} />
    </>
  );
}
