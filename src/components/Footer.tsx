import { FormEvent, useState } from 'react';
import { AppRoute } from '../data/sikkimData';
import { PrayerFlagDivider } from './PrayerFlagDivider';

interface FooterProps {
  onNavigate: (next: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-primary text-on-primary border-t border-surface/15">
      <PrayerFlagDivider />

      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-surface/15">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-sm text-on-primary">Our Sikkim</span>
            <p className="font-body text-body-md text-on-dark-variant">
              Boutique Sikkim &amp; Eastern Himalayan travel specialists based on MG Marg, Gangtok.
              Crafting private, permit-ready mountain journeys since 2014.
            </p>
            <div className="flex items-center gap-gutter-sm">
              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'home', section: 'gallery' });
                }}
                aria-label="Instagram Gallery"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-accent hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </a>
              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'home', section: 'gallery' });
                }}
                aria-label="YouTube Expeditions"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-accent hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  smart_display
                </span>
              </a>
              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'home', section: 'destinations' });
                }}
                aria-label="Sikkim Travel Map"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-accent hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  public
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm items-start">
            <h3 className="font-label text-label-lg text-accent uppercase tracking-wider mb-1">
              Popular Packages
            </h3>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'destination', slug: 'lachung-yumthang' })}
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary text-left cursor-pointer"
            >
              North Sikkim Alpine Trail (5N/6D)
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'packages', initialCategory: 'honeymoon' })}
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary text-left cursor-pointer"
            >
              Kanchenjunga Honeymoon (6N/7D)
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'destination', slug: 'zuluk' })}
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary text-left cursor-pointer"
            >
              Zuluk Silk Route Odyssey (4N/5D)
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'packages' })}
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary text-left cursor-pointer"
            >
              Grand Sikkim 360° (8N/9D)
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', section: 'seasons' })}
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary text-left cursor-pointer"
            >
              Best Time to Visit Guide
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-accent uppercase tracking-wider mb-1">
              Gangtok Office
            </h3>
            <p className="font-body text-body-md text-on-dark-variant flex items-start gap-2">
              <span
                className="material-symbols-outlined text-accent text-title-md shrink-0 mt-0.5"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>2nd Floor, Himalayan Arcade, MG Marg, Gangtok, Sikkim 737101</span>
            </p>
            <a
              href="tel:+919832044112"
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary flex items-center gap-2 tabular-nums"
            >
              <span className="material-symbols-outlined text-accent text-title-md shrink-0" aria-hidden="true">
                call
              </span>
              <span>+91 98320 44112</span>
            </a>
            <a
              href="mailto:concierge@sikkimcurators.in"
              className="font-body text-body-md text-on-dark-variant hover:text-on-primary flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-accent text-title-md shrink-0" aria-hidden="true">
                mail
              </span>
              <span>concierge@sikkimcurators.in</span>
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-accent uppercase tracking-wider mb-1">
              Seasonal Dispatches
            </h3>
            <p className="font-body text-body-md text-on-dark-variant">
              Get snow alerts, rhododendron bloom dates, and private departure offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 mt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Newsletter email"
                className="w-full rounded-full px-4 py-2 bg-primary-container border border-surface/20 text-on-primary text-body-md placeholder:text-on-dark-variant focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-accent text-on-accent font-label text-label-md shrink-0 hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="font-label text-label-sm text-accent">
                Subscribed! You will receive our next seasonal mountain dispatch.
              </p>
            )}
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-on-dark-variant font-body text-body-md">
          <span>© 2026 Our Sikkim. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md">
            <span>UPI &amp; Cards Accepted</span>
            <span aria-hidden="true">•</span>
            <span>Sikkim Tourism Approved</span>
            <span aria-hidden="true">•</span>
            <span>SSL Secured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
