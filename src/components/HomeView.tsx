import { FormEvent, useEffect, useState } from 'react';
import {
  AppRoute,
  BLOG_POSTS,
  BlogArticle,
  DESTINATIONS,
  DurationFilter,
  EXPERIENCES,
  FAQS,
  IMAGES,
  PACKAGES,
  PackageCategory,
  SEASONS,
  TESTIMONIALS,
} from '../data/sikkimData';
import { LightboxItem } from './LightboxModal';
import { PackageCard } from './PackageCard';
import { PrayerFlagDivider } from './PrayerFlagDivider';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (next: AppRoute, prefillInterest?: string) => void;
  onOpenLightbox: (items: LightboxItem[], index: number, isFilm?: boolean) => void;
  onOpenArticle: (article: BlogArticle) => void;
  prefilledInterest?: string;
}

const FILTER_TABS: { key: PackageCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'family', label: 'Family' },
  { key: 'honeymoon', label: 'Honeymoon' },
  { key: 'adventure', label: 'Adventure' },
  { key: 'group', label: 'Group' },
  { key: 'luxury', label: 'Luxury' },
  { key: 'budget', label: 'Budget' },
];

export function HomeView({
  onNavigate,
  onOpenLightbox,
  onOpenArticle,
  prefilledInterest,
}: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<PackageCategory>('all');
  const [activeSeason, setActiveSeason] = useState<string>('spring');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Hero search bar state
  const [searchDest, setSearchDest] = useState('all');
  const [searchMonth, setSearchMonth] = useState('March – May (Spring Blooms)');
  const [searchDuration, setSearchDuration] = useState<DurationFilter>('all');
  const [searchTravelers, setSearchTravelers] = useState('2 Guests (Couple)');

  // Custom trip planner form state
  const [plannerName, setPlannerName] = useState('');
  const [plannerPhone, setPlannerPhone] = useState('');
  const [plannerEmail, setPlannerEmail] = useState('');
  const [plannerDates, setPlannerDates] = useState('');
  const [plannerTravelers, setPlannerTravelers] = useState('2 Travelers');
  const [plannerBudget, setPlannerBudget] = useState('₹25,000 – ₹40,000 (Boutique)');
  const [plannerInterest, setPlannerInterest] = useState(
    'North Sikkim (Lachung, Yumthang & Gurudongmar)'
  );
  const [plannerMessage, setPlannerMessage] = useState('');
  const [plannerSubmitted, setPlannerSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledInterest) {
      setPlannerMessage(`Interested in: ${prefilledInterest}`);
      setPlannerSubmitted(false);
    }
  }, [prefilledInterest]);

  const homePackages = PACKAGES.filter((p) => p.featuredOnHome);
  const visiblePackages =
    activeFilter === 'all'
      ? homePackages
      : homePackages.filter((p) => p.categories.includes(activeFilter));

  const currentSeason = SEASONS.find((s) => s.id === activeSeason) || SEASONS[0];
  const currentTestimonial = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];

  const homeGalleryLightboxItems: LightboxItem[] = [
    {
      src: IMAGES.heroKanchenjunga,
      caption: 'Watch: 7 Days in Sikkim',
      subtitle: 'Kanchenjunga Dawn & Eastern Himalayan Expedition Preview',
    },
    {
      src: IMAGES.galleryMonasteryFlags,
      caption: 'Monastery Prayer Flags',
      subtitle: 'Morning Chants & Mountain Ridges',
    },
    {
      src: IMAGES.plannerMountainRoad,
      caption: 'Misty Pine Forest Road',
      subtitle: 'Scenic Mountain Ascent Across Sikkim',
    },
    {
      src: IMAGES.destGurudongmar,
      caption: 'Gurudongmar Lake (17,800 ft)',
      subtitle: 'Sacred Glacial Turquoise Waters in North Sikkim',
    },
    {
      src: IMAGES.destZuluk,
      caption: 'Zuluk Silk Route Sunrise',
      subtitle: '32 Hairpin Bends Above the Clouds',
    },
  ];

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    let initialCat: PackageCategory = 'all';
    if (searchTravelers.includes('Couple')) initialCat = 'honeymoon';
    else if (searchTravelers.includes('Family')) initialCat = 'family';
    else if (searchTravelers.includes('Group')) initialCat = 'group';

    if (searchDest === 'north') {
      onNavigate({ page: 'destination', slug: 'lachung-yumthang' });
      return;
    }
    if (searchDest === 'zuluk') {
      onNavigate({ page: 'destination', slug: 'zuluk' });
      return;
    }

    onNavigate({
      page: 'packages',
      initialCategory: initialCat,
      initialDuration: searchDuration,
    });
  };

  const handlePlannerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!plannerName.trim() || !plannerPhone.trim() || !plannerEmail.trim()) return;
    setPlannerSubmitted(true);
  };

  const scrollToPlannerWithPackage = (pkgTitle: string) => {
    setPlannerMessage(`Enquiry for: ${pkgTitle}`);
    setPlannerSubmitted(false);
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 2. FULL-SCREEN HERO + FLOATING GLASSMORPHISM SEARCH BAR */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between pt-28 pb-gutter-xl md:pb-section-sm bg-primary overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={IMAGES.heroKanchenjunga}
            alt="Golden sunrise over snow-capped Mount Kanchenjunga in Sikkim"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-page-margin my-auto py-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-4 py-1.5 rounded-full bg-surface/10 backdrop-blur-md border border-accent/40">
              <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                landscape
              </span>
              <span className="font-label text-label-md text-on-primary uppercase tracking-wider">
                Gangtok • North &amp; West Sikkim • Silk Route
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-primary text-balance">
              Discover the Hidden Himalayan Kingdom of Sikkim
            </h1>

            <p className="font-body text-body-lg text-on-primary-container max-w-2xl text-pretty">
              Bespoke mountain journeys from Kanchenjunga sunrise terraces in Pelling to the glacial
              turquoise waters of Gurudongmar Lake—crafted by local Gangtok specialists with seamless
              permit handling.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'packages' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-lg hover:opacity-90 transition-colors duration-state-change cursor-pointer whitespace-nowrap"
              >
                <span>Explore Packages</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <a
                href="#planner"
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-surface/15 backdrop-blur-md border border-surface/40 text-on-primary font-label text-label-lg hover:bg-surface/25 transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
                  edit_calendar
                </span>
                <span>Plan My Trip</span>
              </a>
            </div>
          </div>
        </div>

        {/* Floating Glassmorphism Search Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-page-margin mt-gutter-lg">
          <form
            id="hero-search-form"
            onSubmit={handleHeroSearch}
            className="bg-primary/75 backdrop-blur-md border border-surface/20 rounded-xl p-gutter-md md:p-gutter-lg shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-end">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-accent flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    location_on
                  </span>
                  Destination
                </span>
                <select
                  name="destination"
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                  className="w-full rounded bg-surface/10 border border-surface/25 text-on-primary text-body-md py-2.5 px-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option className="text-on-surface" value="all">
                    All Sikkim Circuits
                  </option>
                  <option className="text-on-surface" value="gangtok">
                    Gangtok &amp; Tsomgo
                  </option>
                  <option className="text-on-surface" value="north">
                    Lachung, Yumthang &amp; Gurudongmar
                  </option>
                  <option className="text-on-surface" value="west">
                    Pelling &amp; Ravangla
                  </option>
                  <option className="text-on-surface" value="zuluk">
                    Zuluk Silk Route
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-accent flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    calendar_month
                  </span>
                  Travel Month
                </span>
                <select
                  name="month"
                  value={searchMonth}
                  onChange={(e) => setSearchMonth(e.target.value)}
                  className="w-full rounded bg-surface/10 border border-surface/25 text-on-primary text-body-md py-2.5 px-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option className="text-on-surface">March – May (Spring Blooms)</option>
                  <option className="text-on-surface">June (Early Summer)</option>
                  <option className="text-on-surface">Sept – Nov (Clear Peaks)</option>
                  <option className="text-on-surface">Dec – Feb (Winter Snow)</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-accent flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    schedule
                  </span>
                  Duration
                </span>
                <select
                  name="duration"
                  value={searchDuration}
                  onChange={(e) => setSearchDuration(e.target.value as DurationFilter)}
                  className="w-full rounded bg-surface/10 border border-surface/25 text-on-primary text-body-md py-2.5 px-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option className="text-on-surface" value="all">
                    Any Duration
                  </option>
                  <option className="text-on-surface" value="short">
                    4N / 5D Quick Escape
                  </option>
                  <option className="text-on-surface" value="medium">
                    5N / 6D Classic Sikkim
                  </option>
                  <option className="text-on-surface" value="long">
                    7N / 8D+ Grand Circuit
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-accent flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    group
                  </span>
                  Travelers
                </span>
                <select
                  name="travelers"
                  value={searchTravelers}
                  onChange={(e) => setSearchTravelers(e.target.value)}
                  className="w-full rounded bg-surface/10 border border-surface/25 text-on-primary text-body-md py-2.5 px-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option className="text-on-surface">2 Guests (Couple)</option>
                  <option className="text-on-surface">3–5 Guests (Family)</option>
                  <option className="text-on-surface">6+ Guests (Group)</option>
                  <option className="text-on-surface">Solo Traveller</option>
                </select>
              </label>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-colors duration-state-change flex items-center justify-center gap-gutter-sm cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  search
                </span>
                <span>Search Trips</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. TRUST STRIP */}
      <section aria-label="Agency Credentials and Statistics" className="bg-primary text-on-primary border-t border-surface/10">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg pb-gutter-lg border-b border-surface/15">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">
                14,500+
              </span>
              <span className="font-body text-body-md text-on-dark-variant">Happy Travellers</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">
                12+ Years
              </span>
              <span className="font-body text-body-md text-on-dark-variant">Himalayan Expertise</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">
                3,200+
              </span>
              <span className="font-body text-body-md text-on-dark-variant">Tours Completed</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">
                4.9 / 5.0
              </span>
              <span className="font-body text-body-md text-on-dark-variant">Verified Google Rating</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  verified
                </span>
                Govt. Registered (Sikkim Tourism)
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  assignment_turned_in
                </span>
                Permit Assistance Included
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  support_agent
                </span>
                24x7 Local Ground Support
              </span>
            </div>
            <span className="font-mono text-mono-sm text-on-dark-variant">REG NO. SKM/TA/2014/089</span>
          </div>
        </div>
        <PrayerFlagDivider />
      </section>

      {/* 4. POPULAR DESTINATIONS */}
      <section id="destinations" className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="max-w-2xl">
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
                Sacred Valleys &amp; High Passes
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Iconic Destinations Across Sikkim
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              From monastery-lined ridge towns to glacial lakes above 17,000 feet, explore every
              corner of the Eastern Himalayas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.slug}
                type="button"
                onClick={() => onNavigate({ page: 'destination', slug: dest.slug })}
                className="group bg-surface-container rounded-lg overflow-hidden shadow-sm border border-outline-variant/70 hover:-translate-y-1 transition-transform duration-card-hover ease-card-hover flex flex-col text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-primary-container">
                  <SafeImage
                    src={dest.image}
                    alt={dest.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide ease-image-glide"
                  />
                </div>
                <div className="p-gutter-md flex items-center justify-between gap-gutter-sm flex-1 w-full">
                  <div>
                    <h3 className="font-headline text-headline-sm text-primary">{dest.name}</h3>
                    <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                      {dest.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-primary group-hover:text-tertiary transition-colors shrink-0">
                    Explore{' '}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED TOUR PACKAGES */}
      <section id="packages" className="py-section-sm md:py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
                Curated Itineraries
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Featured Sikkim Tour Packages
              </h2>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <p className="font-body text-body-md text-on-surface-variant max-w-md md:text-right">
                Private vehicles, handpicked stays, and complete Inner Line &amp; Protected Area Permit
                handling included.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'packages', initialCategory: activeFilter })}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-tertiary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View all 9 packages &amp; filters</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter tour packages"
            className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-5 py-2 rounded-full font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id="packages-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {visiblePackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                variant="home"
                onViewDetails={(slug) => onNavigate({ page: 'destination', slug })}
                onEnquire={scrollToPlannerWithPackage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCES BY INTEREST */}
      <section className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
              Travel Your Way
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Experiences by Interest
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {EXPERIENCES.map((exp) => (
              <button
                key={exp.title}
                type="button"
                onClick={() => onNavigate({ page: 'packages', initialCategory: exp.filterCategory })}
                className="group p-gutter-lg rounded-lg bg-surface-container border border-outline-variant/70 hover:border-accent transition-colors flex items-start gap-gutter-md text-left cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${exp.iconBgClass}`}
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {exp.icon}
                  </span>
                </div>
                <div>
                  <h3
                    className={`font-headline text-headline-sm text-primary transition-colors ${exp.hoverTitleClass}`}
                  >
                    {exp.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    {exp.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section id="why-us" className="py-section-sm md:py-section-lg bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="max-w-2xl">
              <p className="font-label text-label-md text-accent uppercase tracking-widest mb-2">
                The Our Sikkim Standard
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                Why Travellers Trust Us With Sikkim
              </h2>
            </div>
            <p className="font-body text-body-md text-on-dark-variant max-w-md">
              Mountain travel demands local precision. Our Gangtok-based operations team manages
              every permit, road update, and stay in-house.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {[
              {
                icon: 'person_pin_circle',
                title: 'Local Sikkim Experts',
                desc: 'Born-and-raised Gangtok planners and mountain drivers who know every bend and weather shift.',
              },
              {
                icon: 'villa',
                title: 'Handpicked Hotels & Homestays',
                desc: 'Personally vetted boutique resorts, heritage cottages, and warm village homestays.',
              },
              {
                icon: 'fact_check',
                title: 'Seamless Permit Handling',
                desc: 'Complete Inner Line, Nathula, Gurudongmar, and Zuluk permit paperwork processed before arrival.',
              },
              {
                icon: 'tune',
                title: 'Customizable Itineraries',
                desc: 'Every route adapts to your pace, flight timings at Pakyong/Bagdogra, and comfort preferences.',
              },
              {
                icon: 'receipt_long',
                title: 'Transparent Pricing',
                desc: 'Clear day-by-day inclusions in INR or USD with zero hidden driver or permit surcharges.',
              },
              {
                icon: 'headset_mic',
                title: '24x7 On-Trip Support',
                desc: 'Dedicated trip concierge on WhatsApp and phone throughout your journey in the hills.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-gutter-lg rounded-lg bg-primary-container/60 border border-surface/10 flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-accent text-headline-md" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-on-primary">{item.title}</h3>
                <p className="font-body text-body-md text-on-dark-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE BEST TIME TO VISIT */}
      <section id="seasons" className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
              Seasonal Almanac
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Best Time to Visit Sikkim
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              Select a season to preview weather, blooms, and accessible mountain passes.
            </p>
          </div>

          <div className="bg-surface-container rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <div
              role="tablist"
              aria-label="Sikkim Seasons"
              className="flex flex-wrap justify-center gap-gutter-sm pb-gutter-lg border-b border-outline-variant"
            >
              {SEASONS.map((season) => {
                const active = season.id === activeSeason;
                return (
                  <button
                    key={season.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveSeason(season.id)}
                    className={`px-5 py-2.5 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {season.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="pt-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center">
                <div className="md:col-span-2 flex flex-col gap-gutter-sm">
                  <span
                    className={`inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full font-label text-label-md ${currentSeason.badgeClass}`}
                  >
                    {currentSeason.badge}
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">
                    {currentSeason.title}
                  </h3>
                  <p className="font-body text-body-lg text-on-surface-variant">
                    {currentSeason.description}
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                  {currentSeason.metrics.map((m) => (
                    <div key={m.label} className="flex justify-between font-body text-body-md">
                      <span className="text-on-surface-variant">{m.label}</span>
                      <span className={`font-semibold ${m.valueClass}`}>{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. HOW IT WORKS */}
      <section className="py-section-sm md:py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
              Effortless Planning
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              How Your Journey Comes Together
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              {
                num: '01',
                title: 'Share Your Plan',
                desc: 'Tell us your dates, group size, and whether you prefer boutique luxury or scenic homestays.',
              },
              {
                num: '02',
                title: 'Get Custom Itinerary',
                desc: 'Receive a tailored day-by-day route with hotel options and transparent pricing within 4 hours.',
              },
              {
                num: '03',
                title: 'Confirm & Pay',
                desc: 'Lock your trip with a 25% booking deposit while our Gangtok desk secures all your permits.',
              },
              {
                num: '04',
                title: 'Travel Stress-Free',
                desc: 'Meet your chauffeur at Bagdogra or Pakyong Airport and enjoy 24x7 concierge care.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/60 flex flex-col gap-gutter-sm"
              >
                <span className="w-11 h-11 rounded-full bg-primary text-accent font-headline text-title-lg flex items-center justify-center tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-headline text-headline-sm text-primary">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TRAVEL ESSENTIALS */}
      <section className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
                Before You Ascend
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Sikkim Travel Essentials
              </h2>
            </div>
            <a
              href="#planner"
              className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                verified_user
              </span>
              <span>Get Permit Help</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/70 shadow-sm flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-accent text-headline-md" aria-hidden="true">
                badge
              </span>
              <h3 className="font-headline text-headline-sm text-primary">
                ILP &amp; Protected Area Permits
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Indian nationals require Protected Area Permits for Nathula, Tsomgo, Zuluk, and North
                Sikkim. International guests need an Inner Line Permit (ILP) plus RAP—all arranged by
                our team with passport/ID copies.
              </p>
            </article>

            <article className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/70 shadow-sm flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-accent text-headline-md" aria-hidden="true">
                thermostat
              </span>
              <h3 className="font-headline text-headline-sm text-primary">
                Altitude &amp; Weather Tips
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Gangtok sits at 5,400 ft while Gurudongmar reaches 17,800 ft. We pace your itinerary
                with gradual acclimatisation nights in Lachen or Lachung and carry portable oxygen
                cylinders in every high-altitude SUV.
              </p>
            </article>

            <article className="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant/70 shadow-sm flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-accent text-headline-md" aria-hidden="true">
                backpack
              </span>
              <h3 className="font-headline text-headline-sm text-primary">What to Pack</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Pack thermal base layers, a windproof down jacket, UV sunglasses, sturdy grip shoes,
                lip balm, and 6 passport photos with original government photo ID (Aadhaar/Voter
                ID/Passport).
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 11. PHOTO & VIDEO GALLERY */}
      <section id="gallery" className="py-section-sm md:py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
              Visual Dispatches
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Postcards From the Roof of the East
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            <div className="col-span-2 row-span-2 relative rounded-lg overflow-hidden group min-h-64 bg-primary">
              <SafeImage
                src={IMAGES.heroKanchenjunga}
                alt="Kanchenjunga dawn film preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
              />
              <div className="absolute inset-0 bg-primary/35 flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(homeGalleryLightboxItems, 0, true)}
                  aria-label="Play Sikkim expedition film"
                  className="w-16 h-16 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-xl hover:scale-105 transition-transform cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-headline-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </button>
                <span className="font-headline text-headline-sm text-on-primary">
                  Watch: 7 Days in Sikkim
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(homeGalleryLightboxItems, 1, false)}
              className="rounded-lg overflow-hidden aspect-[3/4] bg-primary-container cursor-pointer group"
            >
              <SafeImage
                src={IMAGES.galleryMonasteryFlags}
                alt="Prayer flags at a Sikkim monastery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(homeGalleryLightboxItems, 2, false)}
              className="rounded-lg overflow-hidden aspect-[3/4] bg-primary-container cursor-pointer group"
            >
              <SafeImage
                src={IMAGES.plannerMountainRoad}
                alt="Misty pine forest road in Sikkim"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(homeGalleryLightboxItems, 3, false)}
              className="rounded-lg overflow-hidden aspect-[4/3] bg-primary-container cursor-pointer group"
            >
              <SafeImage
                src={IMAGES.destGurudongmar}
                alt="Turquoise Gurudongmar Lake"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(homeGalleryLightboxItems, 4, false)}
              className="rounded-lg overflow-hidden aspect-[4/3] bg-primary-container cursor-pointer group"
            >
              <SafeImage
                src={IMAGES.destZuluk}
                alt="Zuluk Silk Route sunrise"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS CAROUSEL */}
      <section className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
                Guest Stories
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Loved by Travellers Worldwide
              </h2>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                id="prev-testimonial"
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-11 h-11 rounded-full border border-outline text-primary hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                id="next-testimonial"
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-11 h-11 rounded-full border border-outline text-primary hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div
            id="testimonial-carousel"
            className="bg-surface-container rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm"
          >
            <div className="flex flex-col md:flex-row items-center gap-gutter-lg">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shrink-0 border-2 border-accent">
                <SafeImage
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-gutter-sm text-center md:text-left">
                <div
                  className="flex items-center justify-center md:justify-start gap-1 text-accent"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <span
                      key={star}
                      className="material-symbols-outlined text-title-md"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <blockquote className="font-headline text-headline-sm text-primary text-pretty">
                  {currentTestimonial.quote}
                </blockquote>
                <div className="font-body text-body-md text-on-surface-variant">
                  <strong className="text-primary">{currentTestimonial.name}</strong> •{' '}
                  {currentTestimonial.location} •{' '}
                  <span className="text-tertiary">{currentTestimonial.trip}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. CUSTOM TRIP PLANNER FORM */}
      <section id="planner" className="py-section-sm md:py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-surface-container rounded-xl overflow-hidden shadow-md border border-outline-variant grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-64 lg:min-h-full bg-primary">
              <SafeImage
                src={IMAGES.plannerMountainRoad}
                alt="Himalayan pine forest road in Sikkim"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/20 p-gutter-xl flex flex-col justify-end">
                <span className="font-label text-label-md text-accent uppercase tracking-widest">
                  Bespoke Concierge
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary mt-1">
                  Craft Your Custom Sikkim Trip
                </h2>
                <p className="font-body text-body-md text-on-primary-container mt-2">
                  Receive a personalized itinerary &amp; quote from our Gangtok travel desk within 4
                  hours.
                </p>
              </div>
            </div>

            <form
              id="custom-planner-form"
              onSubmit={handlePlannerSubmit}
              className="lg:col-span-7 p-gutter-lg md:p-gutter-xl grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">Full Name</span>
                <input
                  type="text"
                  required
                  value={plannerName}
                  onChange={(e) => setPlannerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">Phone / WhatsApp</span>
                <input
                  type="tel"
                  required
                  value={plannerPhone}
                  onChange={(e) => setPlannerPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  inputMode="tel"
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">Email Address</span>
                <input
                  type="email"
                  required
                  value={plannerEmail}
                  onChange={(e) => setPlannerEmail(e.target.value)}
                  placeholder="you@example.com"
                  inputMode="email"
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">
                  Preferred Travel Dates
                </span>
                <input
                  type="text"
                  value={plannerDates}
                  onChange={(e) => setPlannerDates(e.target.value)}
                  placeholder="e.g. 14 Apr – 20 Apr"
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">Number of Travelers</span>
                <select
                  value={plannerTravelers}
                  onChange={(e) => setPlannerTravelers(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option>2 Travelers</option>
                  <option>3 – 4 Travelers</option>
                  <option>5 – 8 Travelers</option>
                  <option>9+ Group</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">
                  Budget Range (Per Person)
                </span>
                <select
                  value={plannerBudget}
                  onChange={(e) => setPlannerBudget(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option>₹15,000 – ₹25,000 (Standard)</option>
                  <option>₹25,000 – ₹40,000 (Boutique)</option>
                  <option>₹40,000+ (Luxury Himalayan)</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">Primary Interests</span>
                <select
                  value={plannerInterest}
                  onChange={(e) => setPlannerInterest(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option>North Sikkim (Lachung, Yumthang &amp; Gurudongmar)</option>
                  <option>Pelling Kanchenjunga &amp; West Sikkim</option>
                  <option>Zuluk Silk Route &amp; East Sikkim</option>
                  <option>Complete 360° Sikkim Circuit</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary">
                  Message / Special Requests
                </span>
                <textarea
                  rows={3}
                  value={plannerMessage}
                  onChange={(e) => setPlannerMessage(e.target.value)}
                  placeholder="Tell us about hotel preferences, senior citizens, or honeymoon surprises..."
                  className="w-full rounded px-4 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  Get Free Quote
                </button>
                {plannerSubmitted && (
                  <span
                    id="planner-confirmation"
                    className="font-label text-label-md text-success flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    Thank you, {plannerName}! Our Gangtok specialist will reach out shortly.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 14. LATEST BLOG / TRAVEL GUIDES */}
      <section id="blog" className="py-section-sm md:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
                Editorial Journal
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Latest Sikkim Travel Guides
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenArticle(BLOG_POSTS[0])}
              className="font-label text-label-lg text-primary hover:text-accent inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              Read all dispatches{' '}
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => onOpenArticle(post)}
                className="group bg-surface-container rounded-lg overflow-hidden border border-outline-variant/70 shadow-sm flex flex-col cursor-pointer hover:-translate-y-0.5 transition-transform duration-card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden bg-primary-container">
                  <SafeImage
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-glide"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-tertiary uppercase">
                    {post.category}
                  </span>
                  <h3 className="font-headline text-headline-sm text-primary group-hover:text-tertiary transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">{post.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ ACCORDION */}
      <section className="py-section-sm md:py-section-lg bg-surface-container-low">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-page-margin">
          <div className="text-center mb-gutter-xl">
            <p className="font-label text-label-md text-tertiary uppercase tracking-widest mb-2">
              Common Questions
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                name="faq-group"
                open={idx === 0}
                className="group bg-surface-container rounded-md border border-outline-variant p-gutter-lg"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-primary">{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-accent transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-gutter-md mt-gutter-md border-t border-outline-variant">
                  <p className="font-body text-body-md text-on-surface-variant">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 16. FINAL CTA BANNER */}
      <section className="relative py-section-sm md:py-section-lg bg-primary text-on-primary overflow-hidden">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-page-margin text-center flex flex-col items-center gap-gutter-lg">
          <p className="font-label text-label-md text-accent uppercase tracking-widest">
            Begin Planning Today
          </p>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
            Your Himalayan Story Starts Here
          </h2>
          <p className="font-body text-body-lg text-on-dark-variant max-w-xl">
            Speak directly with our Gangtok travel curators for real-time weather, permit
            availability, and bespoke route advice.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <a
              href="https://wa.me/919832044112"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm px-7 py-3.5 rounded-full bg-success text-on-success font-label text-label-lg hover:opacity-90 transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Us</span>
            </a>
            <a
              href="tel:+919832044112"
              className="inline-flex items-center gap-gutter-sm px-7 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-colors tabular-nums"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span>Call +91 98320 44112</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
