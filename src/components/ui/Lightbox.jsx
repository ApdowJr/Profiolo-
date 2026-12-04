import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Accessible image viewer.
 * - Focus moves into the dialog and returns to the trigger on close.
 * - Escape closes, arrow keys move between images, Tab is trapped.
 * - Page scroll is locked while open.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const focusable = () =>
      Array.from(panelRef.current?.querySelectorAll('button:not([tabindex="-1"])') ?? []);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
      if (event.key === 'Tab') {
        const nodes = focusable();
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, [onClose, onNavigate]);

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-night/95 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        role="presentation"
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 cursor-zoom-out"
      />

      <div ref={panelRef} className="relative z-10 w-full max-w-4xl">
        <div className="flex items-start justify-between gap-4 pb-3">
          <div>
            <p id="lightbox-title" className="font-heading text-base font-bold text-white sm:text-lg">
              {item.title}
            </p>
            <p className="text-sm text-white/70">{item.category}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
            aria-label="Close image viewer"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="max-h-[70vh] w-full rounded-2xl bg-night-soft object-contain"
        />

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            <ChevronLeft size={18} aria-hidden="true" />
            Previous
          </button>
          <p aria-live="polite" className="text-sm font-semibold text-white/75">
            {index + 1} of {items.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Next
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
