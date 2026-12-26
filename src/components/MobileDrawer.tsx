import React, { useEffect } from 'react';
import {
  Baby,
  ChevronRight,
  Home,
  MapPin,
  Shirt,
  Sparkles,
  Tv,
  X,
} from 'lucide-react';
import type { CategorySlug, PageView } from '../types';
import { STORE_IMAGES, STORE_INFO, getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => void;
}

export function MobileDrawer({ open, onClose, onNavigate }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const go = (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => {
    onNavigate(view, opts);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-[2px] flex"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav
        aria-label="Mobile navigation"
        className="w-[86%] max-w-[320px] min-h-screen bg-surface-container-lowest border-r border-outline-variant shadow-2xl flex flex-col justify-between overflow-y-auto"
      >
        <div>
          <div className="bg-primary text-on-primary p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <SafeImage
                  src={STORE_IMAGES.logo}
                  alt="Lord Shiv Collection"
                  fallbackTitle="LS"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-amber shrink-0"
                />
                <div className="min-w-0">
                  <span className="font-headline text-lg font-bold text-on-primary block leading-tight truncate">
                    {STORE_INFO.name}
                  </span>
                  <span className="font-label text-xs text-surface-container block leading-tight">
                    Dwarka Sec-1 &bull; Wholesale &amp; Retail
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-primary-hover text-on-primary shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-whatsapp-green-soft text-on-whatsapp-green-soft font-label text-xs font-bold">
                {STORE_INFO.hours}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-amber-soft text-on-brand-amber-soft font-label text-xs font-bold">
                Free COD
              </span>
            </div>
          </div>

          <div className="p-3 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="px-2 pb-1 font-label text-xs font-bold text-brand-amber-dark uppercase tracking-wider">
                Shop by Category
              </span>
              <button
                type="button"
                onClick={() => go('home', { anchor: 'top' })}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-xl bg-primary text-on-primary font-label text-sm font-semibold shadow-sm"
              >
                <span className="flex items-center gap-2.5">
                  <Home className="w-5 h-5" aria-hidden="true" />
                  <span>Home</span>
                </span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => go('shop', { category: 'women' })}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-label text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-brand-amber-soft text-on-brand-amber-soft inline-flex items-center justify-center">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Women Suits &amp; Kurtis</span>
                </span>
                <span className="font-label text-xs font-bold text-brand-amber-dark tabular-nums">₹349+</span>
              </button>

              <button
                type="button"
                onClick={() => go('shop', { category: 'men' })}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-label text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface inline-flex items-center justify-center">
                    <Shirt className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Men T-Shirts &amp; Coats</span>
                </span>
                <span className="font-label text-xs font-bold text-brand-amber-dark tabular-nums">₹99+</span>
              </button>

              <button
                type="button"
                onClick={() => go('shop', { category: 'kids' })}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-label text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface inline-flex items-center justify-center">
                    <Baby className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Kids Party Wear</span>
                </span>
                <span className="font-label text-xs font-bold text-brand-amber-dark tabular-nums">₹485+</span>
              </button>
            </div>

            <div className="flex flex-col gap-1 pt-3 border-t border-outline-variant">
              <span className="px-2 pb-1 font-label text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                Live &amp; Showroom
              </span>
              <button
                type="button"
                onClick={() => go('home', { anchor: 'live-sale' })}
                className="flex items-center justify-between min-h-[48px] px-3 rounded-xl bg-live-red-soft text-on-live-red-soft font-label text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Tv className="w-5 h-5" aria-hidden="true" />
                  <span>Daily Live Sale</span>
                </span>
                <span className="font-label text-xs font-bold tabular-nums">10:30 AM</span>
              </button>

              <button
                type="button"
                onClick={() => go('contact')}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-xl text-on-surface hover:bg-surface-container-low font-label text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
                  <span>Contact &amp; Showroom</span>
                </span>
                <ChevronRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-surface-container-low border-t border-outline-variant flex flex-col gap-2.5">
          <p className="font-label text-xs font-semibold text-on-surface-variant">
            {STORE_INFO.shortAddress}
          </p>
          <a
            href={getWhatsAppUrl('Hi Lord Shiv Collection, I want to order!')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold shadow-sm hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
