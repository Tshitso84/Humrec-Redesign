import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Clock, Factory } from 'lucide-react';
import {
  AccreditationKey,
  COURSES,
  QuoteDrawerOptions,
  SavedRenewalRecord,
} from '../data/humrecData';
import { HeroSection } from '../components/HeroSection';
import { AccreditationsAndClients } from '../components/AccreditationsAndClients';
import { RenewalTrackerSection } from '../components/RenewalTrackerSection';

interface HomePageProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
  onOpenAccreditation: (key: AccreditationKey) => void;
  onOpenCourseDetail: (courseId: string) => void;
  onRegisterRenewal: (record: SavedRenewalRecord) => void;
}

const FEATURED_COURSE_IDS = ['forklift', 'first-aid', 'working-at-heights'];

export function HomePage({
  onOpenQuote,
  onOpenAccreditation,
  onOpenCourseDetail,
  onRegisterRenewal,
}: HomePageProps) {
  const featuredCourses = COURSES.filter((c) => FEATURED_COURSE_IDS.includes(c.id));

  return (
    <>
      <HeroSection onOpenQuote={onOpenQuote} />
      <AccreditationsAndClients onOpenAccreditation={onOpenAccreditation} />

      <section className="bg-pattern-hatch py-16 lg:py-24 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-bold text-on-surface text-balance">
              Choose Your Training Pathway
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted mt-2">
              Direct workflows tailored for facility SHEQ teams, warehouse supervisors, and SDFs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="h-full bg-surface border border-outline rounded-lg p-7 shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-surface-container text-on-surface-container font-label text-label-sm font-semibold">
                  SHEQ Managers &amp; Operations
                </span>
                <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                  Corporate &amp; On-Site Bookings
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Train entire shifts on your premises with minimal production downtime and
                  site-specific practical assessments.
                </p>
              </div>
              <Link
                to="/corporate"
                className="inline-flex items-center gap-2 font-label text-label-lg font-semibold text-on-surface hover:text-accent-hover transition-colors duration-state-change min-h-[44px] self-start"
              >
                <span>Explore On-Site Training</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </article>

            <article className="h-full bg-surface border border-outline rounded-lg p-7 shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-surface-container text-on-surface-container font-label text-label-sm font-semibold">
                  Logistics &amp; Warehousing
                </span>
                <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                  Operator &amp; Lifting Equipment
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Compliant forklift, crane, and mobile plant operator certification and rapid
                  recertification.
                </p>
              </div>
              <Link
                to="/courses?category=Operator+Training"
                className="inline-flex items-center gap-2 font-label text-label-lg font-semibold text-on-surface hover:text-accent-hover transition-colors duration-state-change min-h-[44px] self-start"
              >
                <span>View Operator Courses</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </article>

            <article className="h-full bg-surface border border-outline rounded-lg p-7 shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-surface-container text-on-surface-container font-label text-label-sm font-semibold">
                  HR &amp; SDF Teams
                </span>
                <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                  Compliance &amp; Refresher Courses
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Keep statutory First Aid, Fire Fighting, Working at Heights, and Dangerous Goods
                  tickets audit-ready.
                </p>
              </div>
              <Link
                to="/courses?category=Refresher"
                className="inline-flex items-center gap-2 font-label text-label-lg font-semibold text-on-surface hover:text-accent-hover transition-colors duration-state-change min-h-[44px] self-start"
              >
                <span>Browse Refresher Courses</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-pattern-crosshair py-16 lg:py-24 border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-bold text-on-surface">
                Most Requested Programmes
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted mt-2">
                Core statutory courses delivered across Gauteng factories, warehouses, and yards.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg font-semibold whitespace-nowrap self-start sm:self-auto"
            >
              <span>View All 9 Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="h-full bg-surface border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 hover:border-outline-strong transition-colors duration-state-change"
              >
                <header className="flex flex-col gap-2.5">
                  <span className="inline-flex self-start items-center px-2.5 py-0.5 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
                    {course.status}
                  </span>
                  <h3 className="font-headline text-title-lg font-semibold text-on-surface">
                    {course.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{course.summary}</p>
                </header>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm text-on-surface-subtle tabular-nums border-t border-outline pt-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                    {course.validity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Factory className="w-4 h-4" aria-hidden="true" />
                    {course.delivery}
                  </span>
                </div>

                <footer className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenCourseDetail(course.id)}
                    className="min-h-[44px] inline-flex items-center text-label-lg font-label font-semibold text-on-surface hover:text-accent-hover underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    View Prerequisites
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote({ course: course.title })}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                  >
                    Quote
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RenewalTrackerSection onRegisterRenewal={onRegisterRenewal} />
    </>
  );
}
