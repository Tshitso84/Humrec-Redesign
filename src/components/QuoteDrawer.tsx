import { FormEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, MessageSquare, Minus, Plus, X } from 'lucide-react';
import {
  COMPANY_META,
  COURSES,
  QuoteDrawerOptions,
  SavedQuoteRecord,
  VENUE_OPTIONS,
} from '../data/humrecData';

interface QuoteDrawerProps {
  open: boolean;
  initialOptions: QuoteDrawerOptions | null;
  onClose: () => void;
  onSaveQuote: (record: SavedQuoteRecord) => void;
}

export function QuoteDrawer({ open, initialOptions, onClose, onSaveQuote }: QuoteDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [learners, setLearners] = useState(8);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([
    'Counterbalance Forklift Operator (Novice & Recertification)',
  ]);
  const [venue, setVenue] = useState<string>(VENUE_OPTIONS[0]);
  const [urgent, setUrgent] = useState(false);
  const [targetDate, setTargetDate] = useState('');
  const [notes, setNotes] = useState('');
  const [retentionAlerts, setRetentionAlerts] = useState(true);
  const [submitted, setSubmitted] = useState<SavedQuoteRecord | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setSubmitted(null);
      if (initialOptions?.course) {
        setSelectedCourses((prev) =>
          prev.includes(initialOptions.course!) ? prev : [initialOptions.course!, ...prev],
        );
      }
      if (initialOptions?.venue) {
        setVenue(initialOptions.venue);
      }
      if (initialOptions?.notes) {
        setNotes(initialOptions.notes);
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, initialOptions]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleAddCourse = (title: string) => {
    if (!title) return;
    setSelectedCourses((prev) => (prev.includes(title) ? prev : [...prev, title]));
  };

  const handleRemoveCourse = (idx: number) => {
    setSelectedCourses((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const refNum = `HMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SavedQuoteRecord = {
      refNum,
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      learners: Math.max(1, learners || 1),
      venue,
      courses: selectedCourses.length
        ? selectedCourses
        : ['General Safety & Operator Inquiry'],
      urgent,
      targetDate: urgent ? '' : targetDate,
      notes: notes.trim(),
      retentionAlerts,
      createdAt: new Date().toISOString(),
    };
    onSaveQuote(record);
    setSubmitted(record);
  };

  const handleNewRequest = () => {
    setCompany('');
    setName('');
    setEmail('');
    setPhone('');
    setLearners(8);
    setUrgent(false);
    setTargetDate('');
    setNotes('');
    setRetentionAlerts(true);
    setSubmitted(null);
  };

  const whatsappText = submitted
    ? encodeURIComponent(
        `Hello Humrec Quote Desk, Ref ${submitted.refNum}: Quote request for ${submitted.learners} learners (${submitted.courses.join(', ')}) at ${submitted.venue}.`,
      )
    : '';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="quote-drawer-title"
      className="drawer-dialog m-0 ml-auto h-full max-h-none w-full max-w-xl bg-surface text-on-surface border-l border-outline shadow-2xl p-0"
    >
      <div className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 border-b border-outline bg-surface">
          <div>
            <h2
              id="quote-drawer-title"
              className="font-headline text-title-lg font-semibold text-on-surface"
            >
              Request a Training Quote
            </h2>
            <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
              Response within 1 business day
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {!submitted ? (
          <div className="p-6 flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg font-semibold text-on-surface">
                  Company Name{' '}
                  <span className="font-body text-body-sm font-normal text-on-surface-subtle">
                    (optional for individual operators)
                  </span>
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Vaal Manufacturing (Pty) Ltd"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-semibold text-on-surface">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Thabo Mokoena"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-semibold text-on-surface">
                    Work Email *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="thabo@company.co.za"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-semibold text-on-surface">
                    Phone / WhatsApp Number *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82 555 0140"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                  />
                </label>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-semibold text-on-surface">
                    Number of Learners
                  </span>
                  <div className="flex items-center border border-outline-strong rounded overflow-hidden min-h-[44px]">
                    <button
                      type="button"
                      onClick={() => setLearners((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease learners"
                      className="w-11 h-11 flex items-center justify-center bg-surface-container-low hover:bg-surface-container text-on-surface cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={learners}
                      onChange={(e) => setLearners(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      aria-label="Number of learners"
                      className="w-full text-center border-0 bg-surface text-on-surface tabular-nums focus:ring-0 focus:outline-none text-body-md"
                    />
                    <button
                      type="button"
                      onClick={() => setLearners((prev) => prev + 1)}
                      aria-label="Increase learners"
                      className="w-11 h-11 flex items-center justify-center bg-surface-container-low hover:bg-surface-container text-on-surface cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg font-semibold text-on-surface">
                  Course(s) Needed *
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedCourses.length === 0 ? (
                    <span className="font-body text-body-sm text-on-surface-subtle">
                      No course selected yet — choose one below.
                    </span>
                  ) : (
                    selectedCourses.map((title, idx) => (
                      <span
                        key={title}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label text-label-sm font-semibold"
                      >
                        <span>{title}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCourse(idx)}
                          aria-label={`Remove ${title}`}
                          className="hover:text-error cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
                <select
                  value=""
                  onChange={(e) => handleAddCourse(e.target.value)}
                  aria-label="Add a course to this quote"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded border border-outline-strong bg-surface text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                >
                  <option value="">+ Add a course to this quote...</option>
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="flex flex-col gap-2">
                <legend className="font-label text-label-lg font-semibold text-on-surface mb-1">
                  Preferred Venue
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {VENUE_OPTIONS.map((option) => {
                    const checked = venue === option;
                    return (
                      <label key={option} className="cursor-pointer">
                        <input
                          type="radio"
                          name="quote-venue"
                          value={option}
                          checked={checked}
                          onChange={() => setVenue(option)}
                          className="sr-only"
                        />
                        <span
                          className={`flex items-center justify-center text-center min-h-[44px] px-3 py-2 rounded border font-label text-body-sm font-semibold transition-colors duration-state-change ${
                            checked
                              ? 'border-primary bg-primary text-on-primary'
                              : 'border-outline-strong bg-surface text-on-surface-muted hover:text-on-surface'
                          }`}
                        >
                          {option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg font-semibold text-on-surface">
                    Target Training Window
                  </span>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={urgent}
                      onChange={(e) => {
                        setUrgent(e.target.checked);
                        if (e.target.checked) setTargetDate('');
                      }}
                      className="rounded border-outline-strong text-accent-hover focus:ring-primary"
                    />
                    <span className="font-label text-label-sm font-semibold text-on-accent-soft bg-accent-soft px-2 py-0.5 rounded-full">
                      Urgent / This Month
                    </span>
                  </label>
                </div>
                <input
                  type="date"
                  disabled={urgent}
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface disabled:opacity-50 disabled:bg-surface-container-low focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                />
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg font-semibold text-on-surface">
                  Notes / Shift Requirements
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention shift times, novice vs. recertification split, or site PPE rules..."
                  className="w-full px-3.5 py-2.5 rounded border border-outline-strong bg-surface text-on-surface placeholder:text-on-surface-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none text-body-md"
                />
              </label>

              <label className="flex items-start gap-3 p-4 rounded-md bg-surface-container-low border border-outline cursor-pointer">
                <input
                  type="checkbox"
                  checked={retentionAlerts}
                  onChange={(e) => setRetentionAlerts(e.target.checked)}
                  className="mt-0.5 rounded border-outline-strong text-primary focus:ring-primary"
                />
                <span className="font-body text-body-sm text-on-surface">
                  <strong>Automated Expiry Alerts:</strong> Notify us 90, 60, and 30 days before
                  these certificates expire.
                </span>
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer"
              >
                Send Quote Request
              </button>
            </form>
          </div>
        ) : (
          <div className="p-6 flex-1 flex flex-col justify-center gap-5">
            <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Quote Request Logged</span>
            </div>
            <h3 className="font-headline text-headline-md font-semibold text-on-surface">
              Thank you — our training desk has your request.
            </h3>
            <div className="bg-surface-container-low border border-outline rounded-md p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-outline pb-2">
                <span className="font-body text-body-sm text-on-surface-subtle">
                  Reference Number
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {submitted.refNum}
                </span>
              </div>
              <div className="font-body text-body-sm text-on-surface-muted flex flex-col gap-1.5">
                <div>
                  <strong className="text-on-surface">Contact:</strong> {submitted.name}
                  {submitted.company ? ` (${submitted.company})` : ''}
                </div>
                <div>
                  <strong className="text-on-surface">Learners:</strong> {submitted.learners}
                </div>
                <div>
                  <strong className="text-on-surface">Venue:</strong> {submitted.venue}
                </div>
                <div>
                  <strong className="text-on-surface">Courses:</strong>{' '}
                  {submitted.courses.join(', ')}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${COMPANY_META.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded bg-primary text-on-primary hover:bg-secondary-dark font-label text-label-lg font-semibold"
              >
                <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Message Quote Desk on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleNewRequest}
                className="min-h-[48px] px-5 py-3 rounded border border-outline-strong bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-lg font-semibold cursor-pointer"
              >
                New Request
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
