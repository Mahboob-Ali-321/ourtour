import { useEffect } from 'react';
import { SafeImage } from './SafeImage';

export interface LightboxItem {
  src: string;
  caption: string;
  subtitle?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  isFilmMode?: boolean;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
  isFilmMode = false,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  useEffect(() => {
    if (!isFilmMode || activeIndex === null || items.length <= 1) return;
    const timer = window.setInterval(() => {
      onSelectIndex((activeIndex + 1) % items.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isFilmMode, activeIndex, items.length, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      id="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-md flex items-center justify-center p-gutter-md"
    >
      <div className="max-w-4xl w-full bg-surface-container rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-outline-variant">
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-primary">{current.caption}</span>
            {current.subtitle && (
              <span className="font-label text-label-md text-on-surface-variant">
                {current.subtitle}
              </span>
            )}
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="w-10 h-10 rounded-full bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="relative bg-primary flex items-center justify-center h-[60vh] md:h-[70vh] overflow-hidden">
          <SafeImage
            src={current.src}
            alt={current.caption}
            className="w-full h-full object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary/80 border border-surface/25 text-on-primary hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary/80 border border-surface/25 text-on-primary hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
