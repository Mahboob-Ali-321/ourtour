/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BlogReaderModal } from './components/BlogReaderModal';
import { DestinationDetailView } from './components/DestinationDetailView';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { LightboxItem, LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PackagesCatalogView } from './components/PackagesCatalogView';
import { AppRoute, BlogArticle } from './data/sikkimData';

export default function App() {
  const [route, setRoute] = useState<AppRoute>({ page: 'home' });
  const [prefilledInterest, setPrefilledInterest] = useState<string | undefined>(undefined);

  // Lightbox state
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxFilmMode, setLightboxFilmMode] = useState(false);

  // Blog article modal state
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const navigate = useCallback((next: AppRoute, interest?: string) => {
    if (interest) {
      setPrefilledInterest(interest);
    }
    setRoute(next);

    if (next.page === 'home' && next.section) {
      window.setTimeout(() => {
        if (next.section === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(next.section!)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const titleMap = {
      home: 'Our Sikkim — Luxury Sikkim & Himalayan Journeys',
      packages: 'Featured Tour Packages — Our Sikkim',
      destination: 'Lachung, Yumthang & Gurudongmar — Our Sikkim',
    };
    document.title = titleMap[route.page];
  }, [route]);

  const handleOpenLightbox = useCallback(
    (items: LightboxItem[], index: number, isFilm = false) => {
      setLightboxItems(items);
      setLightboxIndex(index);
      setLightboxFilmMode(isFilm);
    },
    []
  );

  const handleQuickQuote = () => {
    if (route.page === 'destination') {
      document.getElementById('enquire-card')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate({ page: 'home', section: 'planner' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden pb-16 md:pb-0 bg-surface text-on-surface">
      <Navbar route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
            onOpenArticle={setActiveArticle}
            prefilledInterest={prefilledInterest}
          />
        )}

        {route.page === 'packages' && (
          <PackagesCatalogView
            initialCategory={route.initialCategory}
            initialDuration={route.initialDuration}
            onNavigate={navigate}
          />
        )}

        {route.page === 'destination' && (
          <DestinationDetailView
            slug={route.slug}
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <FloatingActions
        onQuickQuote={handleQuickQuote}
        quoteLabel={route.page === 'destination' ? 'Enquire' : 'Get Quote'}
      />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => {
          setLightboxIndex(null);
          setLightboxFilmMode(false);
        }}
        onSelectIndex={setLightboxIndex}
        isFilmMode={lightboxFilmMode}
      />

      <BlogReaderModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onPlanTrip={() => navigate({ page: 'home', section: 'planner' })}
      />
    </div>
  );
}
