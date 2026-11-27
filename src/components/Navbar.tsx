import { useEffect, useState } from 'react';
import { AppRoute } from '../data/sikkimData';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (next: AppRoute, prefillInterest?: string) => void;
}

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (next: AppRoute) => {
    setMobileOpen(false);
    onNavigate(next);
  };

  const navBgClass =
    scrolled || route.page === 'packages'
      ? 'bg-primary/95 shadow-lg'
      : 'bg-primary/60';

  const isPackages = route.page === 'packages';
  const isDestination = route.page === 'destination';
  const isHome = route.page === 'home';

  return (
    <header
      id="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-state-change ease-state-change backdrop-blur-md border-b border-surface/10 ${navBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => handleLink({ page: 'home', section: 'hero' })}
          className="flex items-center gap-gutter-sm text-on-primary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm text-left cursor-pointer"
        >
          <svg
            className="w-8 h-8 text-accent shrink-0"
            viewBox="0 0 36 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 28L14 11L21 22L26 15L32 28H4Z" />
            <path d="M10.5 16.5L14 19L17.5 16.5" />
            <circle cx="26" cy="8" r="2.5" />
          </svg>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-primary tracking-tight leading-none whitespace-nowrap">
              Our Sikkim
            </span>
            <span className="font-label text-label-sm text-accent uppercase tracking-widest mt-0.5 whitespace-nowrap">
              Himalayan Journeys
            </span>
          </div>
        </button>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleLink({ page: 'home', section: 'hero' })}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isHome ? 'text-on-primary hover:text-accent' : 'text-on-primary hover:text-accent'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() =>
              isDestination
                ? handleLink({ page: 'destination', slug: route.slug })
                : handleLink({ page: 'home', section: 'destinations' })
            }
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isDestination ? 'text-accent' : 'text-on-primary hover:text-accent'
            }`}
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={() => handleLink({ page: 'packages' })}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              isPackages ? 'text-accent' : 'text-on-primary hover:text-accent'
            }`}
          >
            Packages
          </button>
          <button
            type="button"
            onClick={() =>
              isDestination
                ? handleLink({ page: 'destination', slug: route.slug })
                : handleLink({ page: 'home', section: 'planner' })
            }
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan Your Trip
          </button>
          <button
            type="button"
            onClick={() =>
              isDestination
                ? document.getElementById('photo-gallery')?.scrollIntoView({ behavior: 'smooth' })
                : handleLink({ page: 'home', section: 'gallery' })
            }
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleLink({ page: 'home', section: 'blog' })}
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => handleLink({ page: 'home', section: 'why-us' })}
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-gutter-md shrink-0">
          <a
            href="tel:+919832044112"
            className="flex items-center gap-1.5 font-label text-label-lg text-on-primary hover:text-accent transition-colors duration-state-change tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
              call
            </span>
            <span>+91 98320 44112</span>
          </a>
          <button
            type="button"
            onClick={() => {
              if (isDestination) {
                document.getElementById('enquire-card')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                handleLink({ page: 'home', section: 'planner' });
              }
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Enquire Now</span>
          </button>
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface/15 text-on-primary hover:bg-surface/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-drawer"
          className="xl:hidden bg-primary border-t border-surface/15 px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'hero' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'destinations' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Destinations
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'packages' })}
              className={`py-2 text-left font-label text-label-lg cursor-pointer ${
                isPackages ? 'text-accent' : 'text-on-primary hover:text-accent'
              }`}
            >
              Packages
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'planner' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Plan Your Trip
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'gallery' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'blog' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => handleLink({ page: 'home', section: 'why-us' })}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2 text-left font-label text-label-lg text-on-primary hover:text-accent cursor-pointer"
            >
              Contact
            </button>
            <div className="pt-gutter-sm mt-gutter-sm border-t border-surface/15 flex items-center justify-between gap-gutter-md">
              <a
                href="tel:+919832044112"
                className="font-label text-label-lg text-accent tabular-nums"
              >
                +91 98320 44112
              </a>
              <button
                type="button"
                onClick={() => handleLink({ page: 'home', section: 'planner' })}
                className="px-5 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
