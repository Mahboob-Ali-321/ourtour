interface FloatingActionsProps {
  onQuickQuote: () => void;
  quoteLabel?: string;
}

export function FloatingActions({
  onQuickQuote,
  quoteLabel = 'Get Quote',
}: FloatingActionsProps) {
  return (
    <>
      <a
        href="https://wa.me/919832044112"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 md:bottom-6 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-success text-on-success font-label text-label-lg shadow-xl hover:scale-105 transition-transform"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          chat
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-primary border-t border-surface/15 px-gutter-md py-2 flex items-center gap-gutter-sm">
        <a
          href="tel:+919832044112"
          className="flex-1 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={onQuickQuote}
          className="flex-1 py-2.5 rounded-full bg-primary-container text-on-primary font-label text-label-lg flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>{quoteLabel}</span>
        </button>
      </div>
    </>
  );
}
