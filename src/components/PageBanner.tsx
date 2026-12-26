import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  breadcrumb: string;
  kicker?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function PageBanner({ breadcrumb, kicker, title, description, actions }: PageBannerProps) {
  return (
    <section className="relative bg-pattern-blueprint text-on-primary border-b border-secondary-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300/90 mb-1">
            <Link to="/" className="hover:text-on-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" aria-hidden="true" />
            <span className="text-on-primary font-medium">{breadcrumb}</span>
          </nav>

          {kicker && (
            <p className="font-label text-label-sm font-semibold text-amber-300">
              {kicker}
            </p>
          )}

          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-bold text-on-primary text-balance leading-tight">
            {title}
          </h1>

          <p className="font-body text-body-md text-slate-200/90 text-pretty mt-0.5">
            {description}
          </p>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-3 shrink-0 lg:self-center">
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
