import { useEffect } from 'react';
import { BlogArticle } from '../data/sikkimData';
import { SafeImage } from './SafeImage';

interface BlogReaderModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onPlanTrip: () => void;
}

export function BlogReaderModal({ article, onClose, onPlanTrip }: BlogReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-primary/85 backdrop-blur-md flex items-center justify-center p-gutter-md"
    >
      <article className="max-w-2xl w-full max-h-[88vh] bg-surface-container rounded-xl overflow-hidden shadow-2xl flex flex-col">
        <div className="relative h-56 bg-primary-container shrink-0">
          <SafeImage src={article.image} alt={article.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/80 text-on-primary hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-on-primary">
            <span className="font-label text-label-md text-accent uppercase tracking-wider">
              {article.category} · {article.readTime}
            </span>
            <h2 className="font-headline text-headline-md text-on-primary mt-1">{article.title}</h2>
          </div>
        </div>

        <div className="p-gutter-lg md:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-primary font-medium">{article.summary}</p>
          {article.sections.map((sec) => (
            <div key={sec.heading} className="flex flex-col gap-1.5">
              <h3 className="font-headline text-headline-sm text-primary">{sec.heading}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="px-gutter-lg py-gutter-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-gutter-md shrink-0">
          <span className="font-body text-body-md text-on-surface-variant">
            Need help with permits or routes?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onPlanTrip();
            }}
            className="px-5 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            Plan My Trip
          </button>
        </div>
      </article>
    </div>
  );
}
