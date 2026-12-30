import { Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROFILE } from '../data/siteData';
import type { NotificationKind, NotificationOptions } from '../utils/notifications';
import { ContactFormCard } from './ContactFooter';

type NotifyFn = (
  kind: NotificationKind,
  message: string,
  options?: NotificationOptions
) => void;

export function ContactModal({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: NotifyFn;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/88 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060906] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#090d09] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="csume-terminal-font text-[10.5px] font-semibold tracking-[0.14em] text-[#c4f82a]">
              // QUICK CONTACT
            </p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-display text-[20px] font-semibold tracking-[-0.025em] text-white sm:text-[22px]"
            >
              Start a conversation with {PROFILE.brandName}
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[12.5px] text-[#8b95a5]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#c4f82a]" />
                {PROFILE.email}
              </span>
              <span className="hidden text-white/20 sm:inline">·</span>
              <span>Replies within 24 hrs</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <ContactFormCard
            onNotify={onNotify}
            compact
            idPrefix="contact-modal"
          />
        </div>
      </div>
    </div>
  );
}
