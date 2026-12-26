import { FormEvent, useState } from 'react';
import { BellRing, CalendarSync, CheckCircle2 } from 'lucide-react';
import { RENEWAL_CATEGORIES, SavedRenewalRecord } from '../data/humrecData';

interface RenewalTrackerSectionProps {
  onRegisterRenewal: (record: SavedRenewalRecord) => void;
}

export function RenewalTrackerSection({ onRegisterRenewal }: RenewalTrackerSectionProps) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState<string>(RENEWAL_CATEGORIES[0]);
  const [teamSize, setTeamSize] = useState<number>(15);
  const [submittedRecord, setSubmittedRecord] = useState<SavedRenewalRecord | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    if (!trimmedEmail || !trimmedCompany) return;

    const record: SavedRenewalRecord = {
      email: trimmedEmail,
      company: trimmedCompany,
      category,
      teamSize: Math.max(1, teamSize || 1),
      createdAt: new Date().toISOString(),
    };
    onRegisterRenewal(record);
    setSubmittedRecord(record);
  };

  const handleReset = () => {
    setEmail('');
    setCompany('');
    setCategory(RENEWAL_CATEGORIES[0]);
    setTeamSize(15);
    setSubmittedRecord(null);
  };

  return (
    <section id="renewal-tracker" className="bg-pattern-blueprint text-on-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-secondary-dark text-on-secondary-dark font-label text-label-sm font-semibold border border-on-surface-subtle/30">
            Automated Compliance Retention
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-bold text-on-primary text-balance">
            Never Miss a Statutory Certificate Expiry.
          </h2>
          <p className="font-body text-body-lg text-outline max-w-prose text-pretty">
            Safety and operator tickets lapse quietly. Register your training schedule to receive
            proactive reminders at{' '}
            <strong className="text-on-primary font-semibold tabular-nums">
              90, 60, and 30 days
            </strong>{' '}
            before your team requires recertification.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2 text-body-sm text-outline-strong tabular-nums">
            <span className="inline-flex items-center gap-2">
              <BellRing className="w-[18px] h-[18px] text-accent" aria-hidden="true" />
              90 / 60 / 30-Day Alerts
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarSync className="w-[18px] h-[18px] text-accent" aria-hidden="true" />
              Annual &amp; Biennial Cycles
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-secondary-dark/90 backdrop-blur-md border border-on-surface-subtle/30 rounded-lg p-6 sm:p-8 shadow-lg">
            {!submittedRecord ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg font-semibold text-on-primary">
                      Work Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sheq@company.co.za"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-on-surface-subtle/40 bg-primary text-on-primary placeholder:text-on-surface-subtle focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg font-semibold text-on-primary">
                      Company Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g., Vaal Logistics (Pty) Ltd"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-on-surface-subtle/40 bg-primary text-on-primary placeholder:text-on-surface-subtle focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none text-body-md"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg font-semibold text-on-primary">
                      Primary Course Category
                    </span>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-on-surface-subtle/40 bg-primary text-on-primary focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none text-body-md"
                    >
                      {RENEWAL_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg font-semibold text-on-primary">
                      Approximate Team Size
                    </span>
                    <input
                      type="number"
                      min={1}
                      value={teamSize}
                      onChange={(e) => setTeamSize(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-on-surface-subtle/40 bg-primary text-on-primary tabular-nums focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none text-body-md"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-state-change font-label text-label-lg font-semibold cursor-pointer"
                >
                  Activate Renewal Alerts
                </button>
              </form>
            ) : (
              <div className="py-6 flex flex-col items-start gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-verified-container text-on-verified-container font-label text-label-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Renewal Schedule Registered</span>
                </div>
                <h3 className="font-headline text-title-lg font-semibold text-on-primary">
                  90 / 60 / 30-Day Expiry Alerts Active
                </h3>
                <p className="font-body text-body-md text-outline">
                  Alerts for {submittedRecord.company} ({submittedRecord.category}) will be sent to{' '}
                  {submittedRecord.email} at 90, 60, and 30 days prior to expiry.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-label text-label-lg font-semibold text-accent hover:text-on-primary underline underline-offset-4 cursor-pointer"
                >
                  Register another department
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
