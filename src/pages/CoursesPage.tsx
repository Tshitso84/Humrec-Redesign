import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Clock, Factory, Search, SearchX } from 'lucide-react';
import {
  COURSE_CATEGORY_TABS,
  COURSES,
  CourseCategory,
  QuoteDrawerOptions,
} from '../data/humrecData';
import { PageBanner } from '../components/PageBanner';

interface CoursesPageProps {
  onOpenCourseDetail: (courseId: string) => void;
  onOpenQuote: (opts?: QuoteDrawerOptions) => void;
}

const VALID_CATEGORIES = new Set<string>([...COURSE_CATEGORY_TABS, 'Refresher']);

export function CoursesPage({ onOpenCourseDetail, onOpenQuote }: CoursesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') || 'All Courses';
  const [activeCategory, setActiveCategory] = useState<CourseCategory>(
    VALID_CATEGORIES.has(initialParam) ? (initialParam as CourseCategory) : 'All Courses',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [onsiteOnly, setOnsiteOnly] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All Courses';
    if (VALID_CATEGORIES.has(paramCat)) {
      setActiveCategory(paramCat as CourseCategory);
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: CourseCategory) => {
    setActiveCategory(cat);
    if (cat === 'All Courses') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setOnsiteOnly(false);
    handleSelectCategory('All Courses');
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCourses = COURSES.filter((c) => {
    const matchesCat =
      activeCategory === 'All Courses' ||
      (activeCategory === 'Refresher' ? c.refresher : c.category === activeCategory);
    const matchesOnsite = !onsiteOnly || c.onsite;
    const matchesSearch =
      !normalizedQuery ||
      c.title.toLowerCase().includes(normalizedQuery) ||
      c.summary.toLowerCase().includes(normalizedQuery) ||
      c.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesOnsite && matchesSearch;
  });

  return (
    <>
      <PageBanner
        breadcrumb="Courses"
        kicker="SETA, QCTO & Dept. of Labour Aligned"
        title="Accredited Course Catalogue"
        description="Filter by compliance discipline, inspect entry prerequisites and PPE requirements, or add courses directly to a group quote."
        actions={
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold whitespace-nowrap cursor-pointer"
          >
            Request Custom Group Quote
          </button>
        }
      />

      <section className="bg-pattern-crosshair py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-outline">
            <div role="tablist" aria-label="Course Categories" className="flex flex-wrap items-center gap-2">
              {COURSE_CATEGORY_TABS.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(cat)}
                    className={`min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg font-semibold transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface border border-outline text-on-surface-muted hover:text-on-surface hover:border-outline-strong'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-full border border-outline-strong bg-surface cursor-pointer select-none self-start lg:self-auto shrink-0">
              <input
                type="checkbox"
                checked={onsiteOnly}
                onChange={(e) => setOnsiteOnly(e.target.checked)}
                className="rounded border-outline-strong text-primary focus:ring-primary"
              />
              <span className="font-label text-label-lg font-semibold text-on-surface whitespace-nowrap">
                On-Site Available Only
              </span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
              Showing <strong className="text-on-surface">{filteredCourses.length}</strong> of{' '}
              {COURSES.length} accredited programmes
            </p>
            <div className="relative w-full sm:w-80">
              <Search
                aria-hidden="true"
                className="w-[18px] h-[18px] text-on-surface-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course (e.g., Forklift, First Aid)..."
                aria-label="Search courses"
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
              />
            </div>
          </div>

          {activeCategory === 'Refresher' && (
            <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-md bg-accent-soft text-on-accent-soft font-body text-body-sm">
              <span>Showing compliance &amp; refresher courses eligible for recertification.</span>
              <button
                type="button"
                onClick={() => handleSelectCategory('All Courses')}
                className="font-label font-semibold underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                Show All
              </button>
            </div>
          )}

          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredCourses.map((course) => {
                const pillClass =
                  course.statusType === 'success'
                    ? 'bg-verified-container text-on-verified-container'
                    : 'bg-accent-soft text-on-accent-soft';
                return (
                  <article
                    key={course.id}
                    className="h-full bg-surface border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 hover:border-outline-strong transition-colors duration-state-change"
                  >
                    <header className="flex flex-col gap-2.5">
                      <span
                        className={`inline-flex self-start items-center px-2.5 py-0.5 rounded-full ${pillClass} font-label text-label-sm font-semibold`}
                      >
                        {course.status}
                      </span>
                      <h2 className="font-headline text-title-lg font-semibold text-on-surface">
                        {course.title}
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {course.summary}
                      </p>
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
                        Quote This Course
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface border border-outline rounded-lg p-10 text-center flex flex-col items-center gap-3">
              <SearchX className="w-8 h-8 text-on-surface-subtle" aria-hidden="true" />
              <p className="font-headline text-title-lg font-semibold text-on-surface">
                No matching courses found
              </p>
              <p className="font-body text-body-md text-on-surface-muted">
                Try clearing your search filter or switching back to All Courses.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 min-h-[44px] px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
