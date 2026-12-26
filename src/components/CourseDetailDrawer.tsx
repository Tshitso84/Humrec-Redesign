import { MouseEvent, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CourseItem } from '../data/humrecData';

interface CourseDetailDrawerProps {
  course: CourseItem | null;
  onClose: () => void;
  onQuoteCourse: (courseTitle: string) => void;
}

export function CourseDetailDrawer({
  course,
  onClose,
  onQuoteCourse,
}: CourseDetailDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (course) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [course]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const pillClass =
    course?.statusType === 'warning'
      ? 'bg-accent-soft text-on-accent-soft'
      : 'bg-verified-container text-on-verified-container';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="course-detail-title"
      className="drawer-dialog m-0 ml-auto h-full max-h-none w-full max-w-xl bg-surface text-on-surface border-l border-outline shadow-2xl p-0"
    >
      {course && (
        <div className="min-h-full flex flex-col">
          <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 border-b border-outline bg-surface">
            <div>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm font-semibold ${pillClass}`}
              >
                {course.status}
              </span>
              <h2
                id="course-detail-title"
                className="font-headline text-title-lg font-semibold text-on-surface mt-1"
              >
                {course.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close course details"
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-6">
            <p className="font-body text-body-md text-on-surface-muted">{course.summary}</p>

            <div className="grid grid-cols-3 gap-3 bg-surface-container-low border border-outline rounded-md p-4 tabular-nums">
              <div>
                <div className="font-label text-label-sm font-semibold text-on-surface-subtle">
                  Duration
                </div>
                <div className="font-headline text-title-md font-semibold text-on-surface mt-0.5">
                  {course.duration}
                </div>
              </div>
              <div>
                <div className="font-label text-label-sm font-semibold text-on-surface-subtle">
                  Validity
                </div>
                <div className="font-headline text-title-md font-semibold text-on-surface mt-0.5">
                  {course.validity}
                </div>
              </div>
              <div>
                <div className="font-label text-label-sm font-semibold text-on-surface-subtle">
                  Delivery
                </div>
                <div className="font-headline text-title-md font-semibold text-on-surface mt-0.5">
                  {course.delivery}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-title-md font-semibold text-on-surface">
                Entry Prerequisites
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">{course.prerequisites}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-title-md font-semibold text-on-surface">
                What Learners Must Bring (ID / PPE)
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">{course.bring}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-title-md font-semibold text-on-surface">
                Assessment Method
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">{course.assessment}</p>
            </div>
          </div>

          <footer className="sticky bottom-0 px-6 py-4 border-t border-outline bg-surface flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg font-semibold cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onQuoteCourse(course.title)}
              className="flex-1 min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer"
            >
              Quote This Course
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
