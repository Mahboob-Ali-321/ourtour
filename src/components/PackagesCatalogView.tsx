import { useEffect, useMemo, useState } from 'react';
import {
  AppRoute,
  BudgetFilter,
  DurationFilter,
  PACKAGES,
  PackageCategory,
  SortOption,
} from '../data/sikkimData';
import { PackageCard } from './PackageCard';
import { PrayerFlagDivider } from './PrayerFlagDivider';

interface PackagesCatalogViewProps {
  initialCategory?: PackageCategory;
  initialDuration?: DurationFilter;
  onNavigate: (next: AppRoute, prefillInterest?: string) => void;
}

const CATEGORIES: { key: PackageCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'family', label: 'Family' },
  { key: 'honeymoon', label: 'Honeymoon' },
  { key: 'adventure', label: 'Adventure' },
  { key: 'group', label: 'Group' },
  { key: 'luxury', label: 'Luxury' },
  { key: 'budget', label: 'Budget' },
];

export function PackagesCatalogView({
  initialCategory = 'all',
  initialDuration = 'all',
  onNavigate,
}: PackagesCatalogViewProps) {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>(initialCategory);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>(initialDuration);
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setActiveCategory(initialCategory);
    setDurationFilter(initialDuration);
  }, [initialCategory, initialDuration]);

  const filteredAndSorted = useMemo(() => {
    const filtered = PACKAGES.filter((pkg) => {
      const matchCat =
        activeCategory === 'all' || pkg.categories.includes(activeCategory);

      const matchDur =
        durationFilter === 'all' ||
        (durationFilter === 'short' && pkg.days <= 5) ||
        (durationFilter === 'medium' && pkg.days >= 6 && pkg.days <= 7) ||
        (durationFilter === 'long' && pkg.days >= 8);

      const matchBud =
        budgetFilter === 'all' ||
        (budgetFilter === 'under20' && pkg.price < 20000) ||
        (budgetFilter === 'mid' && pkg.price >= 20000 && pkg.price <= 35000) ||
        (budgetFilter === 'above35' && pkg.price > 35000);

      return matchCat && matchDur && matchBud;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      return [...filtered].sort((a, b) => b.ratingNum - a.ratingNum);
    }
    return filtered;
  }, [activeCategory, durationFilter, budgetFilter, sortBy]);

  const resetAll = () => {
    setActiveCategory('all');
    setDurationFilter('all');
    setBudgetFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="pt-20">
      {/* CATALOG HEADER */}
      <section className="bg-primary text-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-label text-label-md text-on-dark-variant"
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
            <span className="text-on-primary font-semibold">Tour Packages</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="max-w-2xl">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Featured Sikkim Tour Packages
              </h1>
              <p className="font-body text-body-lg text-on-dark-variant mt-2 text-pretty">
                Filter by travel style, duration, or budget. Every circuit includes private mountain
                vehicles, vetted stays, and full permit handling.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                9 Curated Circuits
              </span>
              <span className="px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                100% Permit-Ready
              </span>
            </div>
          </div>
        </div>
        <PrayerFlagDivider className="mt-section-sm" />
      </section>

      {/* FILTER BAR & PACKAGE GRID */}
      <section id="catalog" className="py-section-sm bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Multi-Axis Filter Panel */}
          <div className="bg-surface-container rounded-xl border border-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div
              role="tablist"
              aria-label="Filter by travel style"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-5 py-2 rounded-full font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-gutter-md border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-end">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Duration</span>
                <select
                  id="filter-duration"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
                  className="w-full rounded px-3.5 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="all">All Durations</option>
                  <option value="short">4 – 5 Days</option>
                  <option value="medium">6 – 7 Days</option>
                  <option value="long">8+ Days</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Budget (Per Person)</span>
                <select
                  id="filter-budget"
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
                  className="w-full rounded px-3.5 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="all">All Budgets</option>
                  <option value="under20">Under ₹20,000</option>
                  <option value="mid">₹20,000 – ₹35,000</option>
                  <option value="above35">₹35,000+</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Sort By</span>
                <select
                  id="sort-packages"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full rounded px-3.5 py-2.5 bg-surface border border-outline text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="featured">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                </select>
              </label>

              <div className="flex items-center justify-between lg:justify-end gap-gutter-md py-2">
                <span
                  id="pkg-count-label"
                  className="font-label text-label-md text-on-surface-variant tabular-nums"
                >
                  Showing {filteredAndSorted.length} of {PACKAGES.length} packages
                </span>
                <button
                  id="reset-filters"
                  type="button"
                  onClick={resetAll}
                  className="font-label text-label-md text-tertiary hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* 9-CARD GRID OR EMPTY STATE */}
          {filteredAndSorted.length > 0 ? (
            <div
              id="packages-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
            >
              {filteredAndSorted.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  variant="catalog"
                  onViewDetails={(slug) => onNavigate({ page: 'destination', slug })}
                  onEnquire={(title) => onNavigate({ page: 'home', section: 'planner' }, title)}
                />
              ))}
            </div>
          ) : (
            <div
              id="empty-state"
              className="bg-surface-container rounded-xl border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-headline-lg text-primary"
                aria-hidden="true"
              >
                travel_explore
              </span>
              <h2 className="font-headline text-headline-md text-primary">
                No packages match this exact combination
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Reset filters or let our Gangtok specialists craft a custom itinerary for your dates
                and budget.
              </p>
              <button
                id="empty-reset-btn"
                type="button"
                onClick={resetAll}
                className="px-6 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg cursor-pointer"
              >
                Show All 9 Packages
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
