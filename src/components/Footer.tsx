import React from 'react';
import type { CategorySlug, PageView, PolicyKey } from '../types';
import { STORE_IMAGES, STORE_INFO } from '../data/store';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary px-4 md:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-3 pb-4 border-b border-outline/40">
          <SafeImage
            src={STORE_IMAGES.logo}
            alt="Lord Shiv Collection logo"
            fallbackTitle="LS"
            className="w-11 h-11 rounded-full object-cover border border-outline/50 shrink-0"
          />
          <div>
            <p className="font-headline text-lg font-bold text-on-primary">{STORE_INFO.name}</p>
            <p className="font-body text-sm text-surface-container text-balance">
              {STORE_INFO.tagline}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-label text-xs font-bold text-brand-amber-soft uppercase tracking-wider">
              Shop Categories
            </p>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'women' })}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Women Suits &amp; Kurtis
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'men' })}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Men T-Shirts &amp; Coats
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'kids' })}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Kids Party &amp; Winter
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'under-999' })}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Under ₹999 Deals
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-label text-xs font-bold text-brand-amber-soft uppercase tracking-wider">
              Policies &amp; Help
            </p>
            <button
              type="button"
              onClick={() => onOpenPolicy('shipping')}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Free Shipping Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('exchange')}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              7-Day Exchange Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-left font-body text-sm text-surface-container hover:text-on-primary transition-colors"
            >
              Contact &amp; Store Map
            </button>
          </div>

          <div className="col-span-2 md:col-span-1 flex flex-col gap-2">
            <p className="font-label text-xs font-bold text-brand-amber-soft uppercase tracking-wider">
              Showroom
            </p>
            <p className="font-body text-sm text-surface-container">
              {STORE_INFO.address}
            </p>
            <p className="font-label text-xs font-semibold text-surface-container tabular-nums">
              {STORE_INFO.hours} &bull; Phone: {STORE_INFO.phone}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-4 border-t border-outline/40">
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-live-red text-on-live-red font-label text-xs font-bold hover:opacity-90 transition-opacity"
            >
              YouTube Live
            </a>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-primary-hover border border-outline/50 text-on-primary font-label text-xs font-bold hover:border-surface-container transition-colors"
            >
              Instagram
            </a>
            <a
              href={STORE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-primary-hover border border-outline/50 text-on-primary font-label text-xs font-bold hover:border-surface-container transition-colors"
            >
              Facebook
            </a>
          </div>
          <p className="font-label text-xs font-semibold text-surface-container">
            &copy; Lord Shiv Collection &bull; Dwarka Sector 1, New Delhi
          </p>
        </div>
      </div>
    </footer>
  );
}
