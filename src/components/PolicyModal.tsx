import { MouseEvent, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { COMPANY_META, POLICY_CONTENT, PolicyType } from '../data/humrecData';

interface PolicyModalProps {
  policyType: PolicyType | null;
  onClose: () => void;
}

export function PolicyModal({ policyType, onClose }: PolicyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (policyType) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [policyType]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const content = policyType ? POLICY_CONTENT[policyType] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="policy-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg bg-surface text-on-surface border border-outline shadow-2xl p-0"
    >
      {content && (
        <div className="flex flex-col">
          <header className="flex items-center justify-between gap-4 px-6 py-5 border-b border-outline">
            <h2
              id="policy-modal-title"
              className="font-headline text-title-lg font-semibold text-on-surface"
            >
              {content.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal notice"
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>
          <div className="p-6 flex flex-col gap-3">
            <p className="font-body text-body-md text-on-surface-muted">{content.body}</p>
            <p className="font-mono text-mono-sm text-on-surface-subtle tabular-nums">
              {COMPANY_META.fullName} · Reg: {COMPANY_META.reg} · VAT: {COMPANY_META.vat}
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
