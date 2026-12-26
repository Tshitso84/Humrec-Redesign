import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderArchive, Mail, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_META, QuoteDrawerOptions } from '../data/humrecData';

interface HeroSectionProps {
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_training_clean_1798279821104.jpg';

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative bg-primary text-on-primary py-12 lg:py-24 border-b border-secondary-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-verified shrink-0" aria-hidden="true" />
            <span>SETA, QCTO &amp; Dept. of Labour Accredited · Est. 1990</span>
          </span>

          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg font-bold text-on-primary text-balance">
            Compliance-Ready Workplace Safety &amp; Operator Training for Gauteng Industry.
          </h1>

          <p className="font-body text-body-lg text-outline max-w-prose text-pretty">
            Practical, audit-ready certification for Health &amp; Safety, Fire Fighting, First Aid,
            Working at Heights, Forklift/Lifting Equipment, and Dangerous Goods—delivered on-site at
            your facility or at our Waldrift and Germiston campuses.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary transition-colors duration-state-change font-label text-label-lg font-semibold whitespace-nowrap cursor-pointer"
            >
              Request a Group Quote
            </button>
            <Link
              to="/compliance-pack"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded border border-on-surface-subtle/50 bg-secondary-dark/80 text-on-primary hover:bg-secondary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary transition-colors duration-state-change font-label text-label-lg font-semibold whitespace-nowrap"
            >
              <FolderArchive className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Download SDF Compliance Pack</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-body-sm text-outline tabular-nums">
            <a
              href={`mailto:${COMPANY_META.emailTraining}`}
              className="inline-flex items-center gap-1.5 hover:text-on-primary underline underline-offset-4"
            >
              <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{COMPANY_META.emailTraining}</span>
            </a>
            <span aria-hidden="true" className="text-on-surface-subtle">
              ·
            </span>
            <a
              href={COMPANY_META.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-on-primary"
            >
              <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{COMPANY_META.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative rounded-lg overflow-hidden border border-on-surface-subtle/30 bg-surface shadow-lg">
            {imageError ? (
              <div className="w-full aspect-[4/3] bg-gradient-to-br from-primary via-secondary-dark to-primary flex flex-col items-center justify-center gap-3 p-6 text-center text-on-primary">
                <ShieldCheck className="w-12 h-12 text-accent" aria-hidden="true" />
                <p className="font-headline text-title-lg font-semibold">
                  On-Site &amp; Campus Operator Training
                </p>
                <p className="font-body text-body-sm text-outline max-w-xs">
                  Waldrift, Vereeniging &amp; S&amp;J Industrial Precinct, Germiston
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMAGE_PATH}
                alt="South African workplace safety and forklift operator training session at a Gauteng industrial facility"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full aspect-[4/3] object-cover"
              />
            )}

            <div className="p-4 sm:p-5 bg-surface/95 backdrop-blur-md border-t border-outline">
              <div className="grid grid-cols-3 gap-4 divide-x divide-outline">
                <div className="pr-2">
                  <div className="font-headline text-title-md sm:text-title-lg font-semibold text-on-surface tabular-nums">
                    35+ Years
                  </div>
                  <div className="font-body text-body-sm text-on-surface-subtle">
                    Serving SA Industry
                  </div>
                </div>
                <div className="pl-4 pr-2">
                  <div className="font-headline text-title-md sm:text-title-lg font-semibold text-on-surface tabular-nums">
                    2 Campuses
                  </div>
                  <div className="font-body text-body-sm text-on-surface-subtle">
                    Waldrift &amp; Germiston
                  </div>
                </div>
                <div className="pl-4">
                  <div className="font-headline text-title-md sm:text-title-lg font-semibold text-on-surface">
                    On-Site
                  </div>
                  <div className="font-body text-body-sm text-on-surface-subtle">
                    Gauteng &amp; Vaal
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
