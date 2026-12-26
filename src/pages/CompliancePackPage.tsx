import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Download } from 'lucide-react';
import { COMPANY_META, QuoteDrawerOptions, SavedRenewalRecord } from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';
import { RenewalTrackerSection } from '../components/RenewalTrackerSection';

interface CompliancePackPageProps {
  onDownloadPack: () => void;
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
  onRegisterRenewal: (record: SavedRenewalRecord) => void;
}

export function CompliancePackPage({
  onDownloadPack,
  onOpenQuote,
  onRegisterRenewal,
}: CompliancePackPageProps) {
  const [packDownloaded, setPackDownloaded] = useState(false);

  const handleDownload = () => {
    onDownloadPack();
    setPackDownloaded(true);
  };

  return (
    <>
      <PageBanner
        breadcrumb="Compliance Pack"
        kicker="Vendor Onboarding & Procurement"
        title="SDF & Procurement Compliance Pack"
        description="Everything procurement officers and Skills Development Facilitators need to onboard Humrec onto your approved supplier panel."
      />

      <section className="bg-pattern-plate py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-outline rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Vendor Onboarding Ready</span>
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md font-bold text-on-surface mt-3">
                    Complete Supplier Registration Summary
                  </h2>
                  <p className="font-body text-body-md text-on-surface-muted mt-2">
                    Includes our verified legal entity details, core course matrix, accreditation
                    scope overview, and on-site practical safety checklist.
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-md text-on-surface">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-verified shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Company Profile &amp; History <em>(Est. 1990)</em>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 tabular-nums">
                    <CheckCircle2
                      className="w-5 h-5 text-verified shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Reg: <span className="font-mono text-mono-sm">{COMPANY_META.reg}</span> | VAT:{' '}
                      <span className="font-mono text-mono-sm">{COMPANY_META.vat}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-verified shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Accreditation Summary &amp; Scope Matrix</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-verified shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>On-Site Facility &amp; Safety Requirements Checklist</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-surface-container-low border border-outline rounded-md p-5 sm:p-6">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded bg-primary text-on-primary hover:bg-secondary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors duration-state-change font-label text-label-lg font-semibold cursor-pointer"
                >
                  <Download className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span>Download Procurement Pack</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({ notes: 'Please include the 2026 Corporate Rate Card.' })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer"
                >
                  <span>Request Rate Card</span>
                </button>
                {packDownloaded && (
                  <p className="font-body text-body-sm text-verified text-center pt-1">
                    Procurement Pack summary downloaded—contact {COMPANY_META.emailTraining} for
                    signed originals.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <RenewalTrackerSection onRegisterRenewal={onRegisterRenewal} />
    </>
  );
}
