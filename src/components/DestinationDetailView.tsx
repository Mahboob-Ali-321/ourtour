import { FormEvent, useState } from 'react';
import { AppRoute, DESTINATIONS } from '../data/sikkimData';
import { LightboxItem } from './LightboxModal';
import { PrayerFlagDivider } from './PrayerFlagDivider';
import { SafeImage } from './SafeImage';

interface DestinationDetailViewProps {
  slug: string;
  onNavigate: (next: AppRoute) => void;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

export function DestinationDetailView({
  slug,
  onNavigate,
  onOpenLightbox,
}: DestinationDetailViewProps) {
  const destination =
    DESTINATIONS.find((d) => d.slug === slug) ||
    DESTINATIONS.find((d) => d.slug === 'lachung-yumthang')!;

  const relatedDestinations = DESTINATIONS.filter((d) => d.slug !== destination.slug).slice(0, 3);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [month, setMonth] = useState('Apr 2027');
  const [guests, setGuests] = useState('2 Guests');
  const [submitted, setSubmitted] = useState(false);

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const galleryItems: LightboxItem[] = destination.gallery.map((g) => ({
    src: g.src,
    caption: g.caption,
    subtitle: destination.name,
  }));

  return (
    <>
      {/* DESTINATION HERO */}
      <section className="relative pt-32 pb-gutter-xl md:pb-section-sm bg-primary text-on-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={destination.image}
            alt={destination.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/65" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-label text-label-md text-on-primary-container"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', section: 'hero' })}
              className="hover:text-accent transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', section: 'destinations' })}
              className="hover:text-accent transition-colors cursor-pointer"
            >
              Destinations
            </button>
            <span aria-hidden="true">/</span>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/90 text-on-primary font-semibold">
              {destination.name}
            </span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-3.5 py-1 rounded-full bg-surface/15 backdrop-blur-md border border-accent/40 font-label text-label-md text-on-primary">
                {destination.region}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-surface/15 backdrop-blur-md border border-surface/25 font-label text-label-md text-on-primary tabular-nums">
                {destination.elevation}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-tertiary text-on-tertiary font-label text-label-md">
                {destination.permitNote}
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-primary text-balance">
              {destination.heroTitle}
            </h1>

            <p className="font-body text-body-lg text-on-primary-container max-w-2xl text-pretty">
              {destination.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* QUICK FACTS STRIP */}
      <section className="bg-primary text-on-primary border-t border-surface/10">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-accent text-headline-sm shrink-0"
                aria-hidden="true"
              >
                route
              </span>
              <div>
                <p className="font-label text-label-md text-on-dark-variant uppercase">
                  From Gangtok
                </p>
                <p className="font-title text-title-md text-on-primary tabular-nums">
                  {destination.quickFacts.fromGangtok}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-accent text-headline-sm shrink-0"
                aria-hidden="true"
              >
                calendar_month
              </span>
              <div>
                <p className="font-label text-label-md text-on-dark-variant uppercase">
                  Ideal Duration
                </p>
                <p className="font-title text-title-md text-on-primary tabular-nums">
                  {destination.quickFacts.idealDuration}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-accent text-headline-sm shrink-0"
                aria-hidden="true"
              >
                wb_sunny
              </span>
              <div>
                <p className="font-label text-label-md text-on-dark-variant uppercase">
                  Best Season
                </p>
                <p className="font-title text-title-md text-on-primary">
                  {destination.quickFacts.bestSeason}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-accent text-headline-sm shrink-0"
                aria-hidden="true"
              >
                verified_user
              </span>
              <div>
                <p className="font-label text-label-md text-on-dark-variant uppercase">Permits</p>
                <p className="font-title text-title-md text-on-primary">
                  {destination.quickFacts.permits}
                </p>
              </div>
            </div>
          </div>
        </div>
        <PrayerFlagDivider />
      </section>

      {/* MAIN 2-COLUMN CONTENT */}
      <section id="overview" className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* LEFT 8 COLUMNS */}
          <div className="lg:col-span-8 flex flex-col gap-section-sm">
            {/* Overview */}
            <div className="flex flex-col gap-gutter-md">
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest">
                Destination Overview
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                {destination.overviewHeading}
              </h2>
              {destination.overviewParagraphs.map((para) => (
                <p key={para} className="font-body text-body-lg text-on-surface-variant text-pretty">
                  {para}
                </p>
              ))}
            </div>

            {/* Photo Gallery */}
            <div id="photo-gallery" className="flex flex-col gap-gutter-md">
              <div className="flex items-end justify-between gap-gutter-md">
                <div>
                  <p className="font-label text-label-md text-tertiary uppercase tracking-widest">
                    Photo Gallery
                  </p>
                  <h2 className="font-headline text-headline-md text-primary mt-1">
                    {destination.region} in Frames
                  </h2>
                </div>
                <span className="font-label text-label-md text-on-surface-variant">
                  Click any photo to enlarge
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-md">
                {destination.gallery.map((photo, idx) => (
                  <button
                    key={photo.label + idx}
                    type="button"
                    onClick={() => onOpenLightbox(galleryItems, idx)}
                    className="gallery-thumb group relative rounded-lg overflow-hidden aspect-[4/3] bg-primary-container text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent cursor-pointer"
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
                    />
                    <span className="absolute inset-x-0 bottom-0 p-3 bg-primary/90 font-label text-label-sm text-on-primary">
                      {photo.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Day-by-Day Itinerary */}
            <div id="itinerary" className="flex flex-col gap-gutter-md">
              <div>
                <p className="font-label text-label-md text-tertiary uppercase tracking-widest">
                  Suggested Route
                </p>
                <h2 className="font-headline text-headline-md text-primary mt-1">
                  {destination.itinerary.length}-Day {destination.name} Circuit Itinerary
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {destination.itinerary.map((item, idx) => (
                  <details
                    key={item.day}
                    open={idx < 2}
                    className="group bg-surface-container rounded-md border border-outline-variant p-gutter-lg"
                  >
                    <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                      <div className="flex items-center gap-gutter-md">
                        <span className="px-3 py-1 rounded-full bg-primary text-accent font-label text-label-md shrink-0 tabular-nums">
                          {item.day}
                        </span>
                        <span className="font-title text-title-md text-primary">{item.title}</span>
                      </div>
                      <span
                        className="material-symbols-outlined text-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </summary>
                    <div className="pt-gutter-md mt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.description}
                      </p>
                      {item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-surface-container-low font-label text-label-sm text-primary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/70 flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-success" aria-hidden="true">
                    check_circle
                  </span>
                  What&apos;s Included
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {destination.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span
                        className="material-symbols-outlined text-success text-title-md mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        done
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/70 flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary" aria-hidden="true">
                    info
                  </span>
                  Good to Know
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {destination.goodToKnow.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span
                        className="material-symbols-outlined text-tertiary text-title-md mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        remove
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: STICKY QUICK ENQUIRY CARD */}
          <aside id="enquire-card" className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container rounded-xl border border-outline-variant shadow-md overflow-hidden">
              <div className="bg-primary text-on-primary p-gutter-lg flex flex-col gap-1">
                <span className="font-label text-label-md text-accent uppercase tracking-wider">
                  Private Departure
                </span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-headline-lg-mobile text-on-primary tabular-nums">
                    {destination.startingPrice}
                  </span>
                  <span className="font-body text-body-md text-on-dark-variant">
                    / person (twin share)
                  </span>
                </div>
              </div>

              <form onSubmit={handleQuoteSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-primary">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded px-3.5 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-primary">Phone / WhatsApp</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    inputMode="tel"
                    className="w-full rounded px-3.5 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </label>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-primary">Travel Month</span>
                    <select
                      value={month}
                      onChange={(e) => setMonth(e.target.value)}
                      className="w-full rounded px-3 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    >
                      <option>Apr 2027</option>
                      <option>May 2027</option>
                      <option>Oct 2027</option>
                      <option>Dec 2027</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-primary">Guests</span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded px-3 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    >
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6+ Group</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-colors shadow-sm cursor-pointer"
                >
                  Request Custom Quote
                </button>

                {submitted && (
                  <p className="font-label text-label-md text-success text-center">
                    Enquiry sent for {destination.name}! Our Gangtok specialist will reply within 4
                    hours.
                  </p>
                )}

                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between font-label text-label-md text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                      verified
                    </span>{' '}
                    No Hidden Fees
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                      description
                    </span>{' '}
                    PAP Included
                  </span>
                </div>
              </form>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED DESTINATIONS */}
      <section className="py-section-sm bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <h2 className="font-headline text-headline-md text-primary mb-gutter-lg">
            Pair With Other Sikkim Regions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {relatedDestinations.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate({ page: 'destination', slug: rel.slug })}
                className="group bg-surface-container rounded-lg overflow-hidden border border-outline-variant/70 shadow-sm hover:-translate-y-1 transition-transform duration-card-hover flex flex-col text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-primary-container">
                  <SafeImage
                    src={rel.image}
                    alt={rel.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
                  />
                </div>
                <div className="p-gutter-md flex items-center justify-between w-full">
                  <div>
                    <h3 className="font-headline text-headline-sm text-primary">
                      {rel.name} ({rel.region})
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">{rel.tagline}</p>
                  </div>
                  <span
                    className="material-symbols-outlined text-primary group-hover:text-tertiary shrink-0"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
