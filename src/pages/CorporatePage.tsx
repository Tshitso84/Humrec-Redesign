import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck, HardHat, Users } from 'lucide-react';
import { QuoteDrawerOptions, ROLLOUT_SNAPSHOTS } from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';

interface CorporatePageProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
}

const ONSITE_CHECKLIST = [
  'Dedicated classroom or boardroom with seating for learners',
  'Power point and clear wall or screen area for projector presentations',
  'Clear, barricaded practical assessment zone (Forklift, Crane, Fire, or Heights)',
  'Valid South African ID / Passport and required PPE per learner',
  'Valid medical fitness and eye test certificates for operator courses',
  'Purchase Order or booking confirmation submitted prior to commencement',
];

export function CorporatePage({ onOpenQuote }: CorporatePageProps) {
  return (
    <>
      <PageBanner
        breadcrumb="Corporate On-Site"
        kicker="Shift-Friendly Industrial Rollouts"
        title="Corporate & On-Site Training Delivery"
        description="Bring accredited assessors directly to your Gauteng or Vaal Triangle facility to certify entire shifts with minimal production downtime."
        actions={
          <button
            type="button"
            onClick={() => onOpenQuote({ venue: 'On-Site at Our Facility' })}
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold whitespace-nowrap cursor-pointer"
          >
            Plan On-Site Training
          </button>
        }
      />

      <section className="bg-pattern-hatch py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-bold text-on-surface">
              Industrial Proof &amp; Rollout Snapshots
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted mt-2">
              Structured delivery built around shift rosters, warehouse uptime, and WSP/ATR
              compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ROLLOUT_SNAPSHOTS.map((item) => (
              <article
                key={item.title}
                className="h-full bg-surface border border-outline rounded-md p-6 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm font-semibold text-verified uppercase">
                    {item.kicker}
                  </span>
                  <h3 className="font-headline text-title-lg font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="font-body text-body-sm text-on-surface-subtle">
            Note: Snapshot outcomes above represent standard Humrec rollout benchmarks and serve as
            customizable placeholders for verified client-specific metrics.
          </p>
        </div>
      </section>

      <section className="bg-pattern-drafting py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-container font-label text-label-sm font-semibold">
              <HardHat className="w-4 h-4 text-accent-hover" aria-hidden="true" />
              <span>How On-Site Delivery Works</span>
            </span>
            <h2 className="font-headline text-headline-md lg:text-headline-lg font-bold text-on-surface">
              Built Around Your Shift Schedule
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Our mobile instructors assess operators on the exact forklifts, overhead cranes,
              loading bays, and emergency stations your workforce uses daily.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-surface border border-outline rounded-md p-4 shadow-sm">
                <Users className="w-5 h-5 text-accent-hover mb-2" aria-hidden="true" />
                <div className="font-headline text-title-md font-semibold text-on-surface">
                  Group Cohorts
                </div>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">
                  Split rosters across morning and afternoon sessions.
                </p>
              </div>
              <div className="bg-surface border border-outline rounded-md p-4 shadow-sm">
                <ClipboardCheck className="w-5 h-5 text-verified mb-2" aria-hidden="true" />
                <div className="font-headline text-title-md font-semibold text-on-surface">
                  Site Records
                </div>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">
                  Consolidated attendance registers and expiry schedules.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-outline rounded-lg p-6 sm:p-8 shadow-sm">
            <h3 className="font-headline text-title-lg font-semibold text-on-surface">
              On-Site Facility Readiness Checklist
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              Confirm these essentials prior to your scheduled assessment date to keep sessions on
              time.
            </p>
            <ul className="mt-5 flex flex-col gap-3.5 font-body text-body-md text-on-surface">
              {ONSITE_CHECKLIST.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-verified shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 pt-5 border-t border-outline flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote({ venue: 'On-Site at Our Facility' })}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold cursor-pointer"
              >
                Request On-Site Quote
              </button>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg font-semibold"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
