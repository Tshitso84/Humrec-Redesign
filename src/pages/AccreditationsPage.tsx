import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardCheck, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { ACCREDITATION_LIST, AccreditationKey } from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';

interface AccreditationsPageProps {
  accreditationOverrides: Record<string, string>;
  onOpenAccreditation: (key: AccreditationKey) => void;
}

export function AccreditationsPage({
  accreditationOverrides,
  onOpenAccreditation,
}: AccreditationsPageProps) {
  return (
    <>
      <PageBanner
        breadcrumb="Accreditations"
        kicker="Regulatory Verification Matrix"
        title="Accreditations & Statutory Alignment"
        description="Inspect our active regulatory scope boundaries, update reference numbers for vendor packs, and download verification letters."
        actions={
          <Link
            to="/compliance-pack"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold whitespace-nowrap"
          >
            Download Compliance Pack
          </Link>
        }
      />

      <section className="bg-pattern-plate py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {ACCREDITATION_LIST.map((acc) => {
              const displayRef = accreditationOverrides[acc.key] || acc.number;
              return (
                <article
                  key={acc.key}
                  className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-5 hover:border-primary transition-colors"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-headline text-title-lg font-semibold text-on-surface">
                        {acc.shortLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-verified" aria-hidden="true" />
                        Active
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-muted">{acc.name}</p>
                    <dl className="flex flex-col gap-2 pt-3 border-t border-outline text-body-sm">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-on-surface-subtle">Reference</dt>
                        <dd className="font-mono text-mono-sm text-on-surface tabular-nums truncate">
                          {displayRef}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-on-surface-subtle">Scope</dt>
                        <dd className="text-on-surface font-medium text-right">{acc.scope}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-on-surface-subtle">Verified</dt>
                        <dd className="font-mono text-mono-sm text-on-surface tabular-nums">
                          {acc.date}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAccreditation(acc.key)}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded border border-outline-strong bg-surface-container-low hover:bg-surface-container text-on-surface font-label text-label-lg font-semibold cursor-pointer"
                  >
                    <span>Inspect &amp; Download Letter</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-pattern-hatch py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <BadgeCheck className="w-6 h-6 text-verified" aria-hidden="true" />
            <h2 className="font-headline text-title-lg font-semibold text-on-surface">
              Audit-Ready Certificates
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Every successful learner receives verifiable attendance and competency records formatted
              for Department of Employment and Labour inspections.
            </p>
          </div>
          <div className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <ClipboardCheck className="w-6 h-6 text-verified" aria-hidden="true" />
            <h2 className="font-headline text-title-lg font-semibold text-on-surface">
              WSP / ATR Reporting Support
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Structured course codes, learner registers, and invoice breakdowns aligned with annual
              Skills Development Facilitator submissions.
            </p>
          </div>
          <div className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <FileText className="w-6 h-6 text-verified" aria-hidden="true" />
            <h2 className="font-headline text-title-lg font-semibold text-on-surface">
              Vendor Onboarding Files
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Fast access to company registration details, VAT documentation, and signed original
              letters through our training desk.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-surface border border-outline rounded-lg px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-body-sm text-on-surface-muted">
              <ShieldCheck className="w-5 h-5 text-verified shrink-0" aria-hidden="true" />
              <span>Need stamped original certificates for a procurement tender?</span>
            </div>
            <Link
              to="/contact"
              className="font-label text-label-lg font-semibold text-accent-hover hover:text-on-surface underline underline-offset-4 whitespace-nowrap"
            >
              Contact Training Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
