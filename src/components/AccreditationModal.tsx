import { MouseEvent, useEffect, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';
import { AccreditationItem, COMPANY_META } from '../data/humrecData';

interface AccreditationModalProps {
  accreditation: AccreditationItem | null;
  referenceNumber: string;
  onChangeReference: (key: AccreditationItem['key'], value: string) => void;
  onDownloadLetter: (item: AccreditationItem, referenceNumber: string) => void;
  onClose: () => void;
}

export function AccreditationModal({
  accreditation,
  referenceNumber,
  onChangeReference,
  onDownloadLetter,
  onClose,
}: AccreditationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (accreditation) {
      setDownloaded(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [accreditation]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleDownload = () => {
    if (!accreditation) return;
    onDownloadLetter(accreditation, referenceNumber);
    setDownloaded(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="accred-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg bg-surface text-on-surface border border-outline shadow-2xl p-0"
    >
      {accreditation && (
        <div className="flex flex-col">
          <header className="flex items-center justify-between gap-4 px-6 py-5 border-b border-outline">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-verified shrink-0" aria-hidden="true" />
              <h2
                id="accred-modal-title"
                className="font-headline text-title-lg font-semibold text-on-surface"
              >
                Regulatory Body Verification
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          <div className="p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm font-semibold text-on-surface-subtle">
                Regulatory Body
              </span>
              <span className="font-headline text-headline-md font-semibold text-on-surface">
                {accreditation.name}
              </span>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm font-semibold text-on-surface-subtle">
                Accreditation / Registration Number (Editable Reference)
              </span>
              <input
                type="text"
                value={referenceNumber}
                onChange={(e) => onChangeReference(accreditation.key, e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded border border-outline-strong bg-surface-container-low font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low border border-outline rounded-md p-4">
              <div>
                <div className="font-label text-label-sm font-semibold text-on-surface-subtle">
                  Scope Boundary
                </div>
                <div className="font-body text-body-sm text-on-surface font-semibold mt-0.5">
                  {accreditation.scope}
                </div>
              </div>
              <div>
                <div className="font-label text-label-sm font-semibold text-on-surface-subtle">
                  Verification Date
                </div>
                <div className="font-mono text-mono-sm text-on-surface tabular-nums mt-0.5">
                  {accreditation.date}
                </div>
              </div>
            </div>

            {downloaded && (
              <p className="font-body text-body-sm text-verified">
                Verification letter downloaded for vendor onboarding. Contact{' '}
                {COMPANY_META.emailTraining} for stamped originals.
              </p>
            )}

            <button
              type="button"
              onClick={handleDownload}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded bg-primary text-on-primary hover:bg-secondary-dark font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Download Verification Letter</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
