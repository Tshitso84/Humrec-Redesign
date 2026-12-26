import { BadgeCheck, ClipboardCheck, ExternalLink, FileText } from 'lucide-react';
import { ACCREDITATION_LIST, AccreditationKey, CLIENT_LOGOS } from '../data/humrecData';

interface AccreditationsAndClientsProps {
  onOpenAccreditation: (key: AccreditationKey) => void;
}

export function AccreditationsAndClients({
  onOpenAccreditation,
}: AccreditationsAndClientsProps) {
  return (
    <>
      <section
        id="accreditations"
        className="bg-pattern-plate py-12 lg:py-20 border-b border-outline"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-label text-label-sm font-semibold uppercase text-on-surface-subtle tracking-wider">
                Regulatory Verification
              </p>
              <h2 className="font-headline text-headline-md font-semibold text-on-surface mt-1 text-balance">
                Accredited &amp; aligned with South Africa&apos;s key regulatory bodies
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">
              Select any body below to inspect scope and download a verification letter.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACCREDITATION_LIST.map((acc) => (
              <button
                key={acc.key}
                type="button"
                onClick={() => onOpenAccreditation(acc.key)}
                className="text-left bg-surface border border-outline rounded-md p-4 flex flex-col justify-between gap-3 hover:border-primary shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change min-h-[104px] cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="font-headline text-title-md font-semibold text-on-surface">
                    {acc.shortLabel}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-verified shrink-0" aria-hidden="true" />
                </div>
                <span className="font-body text-body-sm text-on-surface-subtle inline-flex items-center gap-1">
                  <span>Click to verify</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>

          <div className="bg-surface border border-outline rounded px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-label-lg font-label font-semibold text-on-surface-muted">
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="w-[18px] h-[18px] text-verified shrink-0" aria-hidden="true" />
              Audit-Ready Certificates
            </span>
            <span aria-hidden="true" className="text-outline-strong hidden sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-2">
              <ClipboardCheck className="w-[18px] h-[18px] text-verified shrink-0" aria-hidden="true" />
              WSP/ATR Aligned
            </span>
            <span aria-hidden="true" className="text-outline-strong hidden sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-2">
              <FileText className="w-[18px] h-[18px] text-verified shrink-0" aria-hidden="true" />
              B-BBEE &amp; SDL Supporting Documentation
            </span>
          </div>
        </div>
      </section>

      <section className="bg-secondary-dark py-12 lg:py-14 border-b border-on-surface-subtle/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">
          <p className="font-body text-body-md text-outline text-center">
            Trusted by safety officers, HR teams, and operations leaders across South Africa.
          </p>
          <div className="w-full grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3.5 items-center text-center">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client}
                className="py-3 px-2 rounded border border-on-surface-subtle/25 bg-primary/45 font-headline text-title-md font-semibold text-outline whitespace-nowrap transition-colors duration-state-change hover:text-on-primary hover:border-accent/50"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
