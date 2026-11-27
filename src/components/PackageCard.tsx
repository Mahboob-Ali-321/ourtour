import { TourPackage } from '../data/sikkimData';
import { SafeImage } from './SafeImage';

interface PackageCardProps {
  pkg: TourPackage;
  onViewDetails: (destinationSlug: string) => void;
  onEnquire: (pkgTitle: string) => void;
  variant?: 'home' | 'catalog';
}

export function PackageCard({
  pkg,
  onViewDetails,
  onEnquire,
  variant = 'home',
}: PackageCardProps) {
  return (
    <article className="pkg-card bg-surface-container rounded-lg overflow-hidden shadow-sm border border-outline-variant/70 flex flex-col justify-between transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-primary-container">
          <SafeImage src={pkg.image} alt={pkg.alt} className="w-full h-full object-cover" />
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full ${
              variant === 'catalog' ? 'bg-primary/90' : 'bg-primary/85'
            } text-on-primary font-label text-label-md tabular-nums`}
          >
            {pkg.durationLabel}
          </span>
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full ${
              variant === 'catalog' ? 'bg-surface-container' : 'bg-surface-container/95'
            } text-primary font-label text-label-md flex items-center gap-1 tabular-nums`}
          >
            <span
              className={`material-symbols-outlined text-title-md ${
                variant === 'catalog' ? 'text-primary' : 'text-accent'
              }`}
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
            {pkg.rating}
          </span>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-primary">{pkg.title}</h3>
          <p className="font-body text-body-md text-on-surface-variant">{pkg.route}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {pkg.highlights.map((tag) => {
              const isFeaturedTag = pkg.highlightFeaturedTag === tag;
              return (
                <span
                  key={tag}
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                    isFeaturedTag
                      ? 'bg-tertiary-soft text-on-tertiary-soft'
                      : 'bg-surface-container-low text-on-surface'
                  }`}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between">
          <span className="font-label text-label-md text-on-surface-variant">Starting from</span>
          <span className="font-headline text-headline-sm text-primary tabular-nums">
            {pkg.priceFormatted}{' '}
            <span className="font-body text-body-md text-on-surface-variant">/ person</span>
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onViewDetails(pkg.destinationSlug)}
            className="flex-1 text-center px-4 py-2.5 rounded-full border border-outline text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors whitespace-nowrap cursor-pointer"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(pkg.title)}
            className="flex-1 text-center px-4 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-colors whitespace-nowrap cursor-pointer"
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
}
