import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import {
  CAMPUS_LOCATIONS,
  QuoteDrawerOptions,
  SERVICE_AREA_TOWNS,
} from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';

interface LocationsPageProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
}

export function LocationsPage({ onOpenQuote }: LocationsPageProps) {
  return (
    <>
      <PageBanner
        breadcrumb="Locations"
        kicker="Vaal Triangle & East Rand"
        title="Training Campuses & Service Area"
        description="Attend practical and theory sessions at either Gauteng/Vaal campus, or book our mobile assessors to deliver directly at your premises."
        actions={
          <button
            type="button"
            onClick={() => onOpenQuote({ venue: 'On-Site at Our Facility' })}
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold whitespace-nowrap cursor-pointer"
          >
            Book Mobile Assessor
          </button>
        }
      />

      <section className="bg-pattern-hatch py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {CAMPUS_LOCATIONS.map((campus) => (
              <article
                key={campus.id}
                className="h-full bg-surface border border-outline rounded-lg p-7 shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-surface-container text-on-surface-container font-label text-label-sm font-semibold">
                    {campus.badge}
                  </span>
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    {campus.title}
                  </h2>
                  <dl className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-muted mt-1">
                    <div className="flex items-start gap-2.5">
                      <dt className="sr-only">Address</dt>
                      <MapPin
                        className="w-5 h-5 text-on-surface-subtle shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <dd>{campus.address}</dd>
                    </div>
                    <div className="flex items-center gap-2.5 tabular-nums">
                      <dt className="sr-only">Phone</dt>
                      <Phone
                        className="w-5 h-5 text-on-surface-subtle shrink-0"
                        aria-hidden="true"
                      />
                      <dd>
                        <a
                          href={campus.phoneHref}
                          className="hover:text-on-surface underline underline-offset-4"
                        >
                          {campus.phone}
                        </a>
                      </dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <dt className="sr-only">Email</dt>
                      <Mail
                        className="w-5 h-5 text-on-surface-subtle shrink-0"
                        aria-hidden="true"
                      />
                      <dd>
                        <a
                          href={`mailto:${campus.email}`}
                          className="hover:text-on-surface underline underline-offset-4"
                        >
                          {campus.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline">
                  <a
                    href={campus.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg font-semibold whitespace-nowrap"
                  >
                    <Navigation className="w-[17px] h-[17px]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenQuote({ venue: campus.venueValue })}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    Book This Venue
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-headline text-title-lg font-semibold text-on-surface">
                On-Site Industrial Service Footprint
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted mt-1">
                We regularly deploy assessors across the Vaal Triangle, East Rand, West Rand, and
                greater Gauteng industrial corridors.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREA_TOWNS.map((town) => (
                <span
                  key={town}
                  className="px-3.5 py-1.5 rounded-full bg-surface-container text-on-surface font-body text-body-sm border border-outline"
                >
                  {town}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
