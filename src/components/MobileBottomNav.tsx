import React from 'react';
import { Home, ShoppingBag, Store, Tv } from 'lucide-react';
import type { CategorySlug, PageView } from '../types';
import { getWhatsAppUrl } from '../data/store';
import { WhatsAppIcon } from './Icons';

interface MobileBottomNavProps {
  currentView: PageView;
  bagCount: number;
  onNavigate: (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => void;
  onOpenBag: () => void;
}

export function MobileBottomNav({
  currentView,
  bagCount,
  onNavigate,
  onOpenBag,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest border-t border-outline-variant shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
    >
      <div className="grid grid-cols-5 items-center min-h-[64px] px-1">
        <button
          type="button"
          onClick={() => onNavigate('home', { anchor: 'top' })}
          className={`relative flex flex-col items-center justify-center min-h-[48px] gap-0.5 transition-colors ${
            currentView === 'home' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className={`w-6 h-0.5 rounded-full mb-0.5 ${
              currentView === 'home' ? 'bg-primary' : 'bg-transparent'
            }`}
            aria-hidden="true"
          />
          <Home className="w-[22px] h-[22px]" strokeWidth={currentView === 'home' ? 2.4 : 1.9} aria-hidden="true" />
          <span className="font-label text-[11px] font-bold leading-none">Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('shop', { category: 'all' })}
          className={`relative flex flex-col items-center justify-center min-h-[48px] gap-0.5 transition-colors ${
            currentView === 'shop' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className={`w-6 h-0.5 rounded-full mb-0.5 ${
              currentView === 'shop' ? 'bg-primary' : 'bg-transparent'
            }`}
            aria-hidden="true"
          />
          <Store className="w-[22px] h-[22px]" strokeWidth={currentView === 'shop' ? 2.4 : 1.9} aria-hidden="true" />
          <span className="font-label text-[11px] font-bold leading-none">Shop</span>
        </button>

        <div className="flex flex-col items-center justify-center pb-1">
          <a
            href={getWhatsAppUrl('Hi Lord Shiv Collection, I want to order!')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="relative -mt-5 inline-flex items-center justify-center w-[56px] h-[56px] rounded-full bg-whatsapp-green text-on-primary shadow-lg ring-4 ring-surface-container-lowest"
          >
            <span className="wa-pulse-ring absolute inset-0 rounded-full bg-whatsapp-green" aria-hidden="true" />
            <WhatsAppIcon className="relative w-7 h-7 fill-white" />
          </a>
          <span className="font-label text-[11px] font-bold text-whatsapp-green-deep leading-none mt-0.5">
            Order
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home', { anchor: 'live-sale' })}
          className="relative flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-on-surface-variant hover:text-live-red transition-colors"
        >
          <span className="w-6 h-0.5 rounded-full mb-0.5 bg-transparent" aria-hidden="true" />
          <div className="relative inline-flex">
            <Tv className="w-[22px] h-[22px]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-live-red"
            />
          </div>
          <span className="font-label text-[11px] font-bold leading-none">Live</span>
        </button>

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open shopping bag, ${bagCount} items`}
          className="relative flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <span className="w-6 h-0.5 rounded-full mb-0.5 bg-transparent" aria-hidden="true" />
          <div className="relative inline-flex">
            <ShoppingBag className="w-[22px] h-[22px]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-1.5 -right-2.5 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-brand-amber-dark text-on-brand-amber-dark tabular-nums"
            >
              <span className="font-label text-[11px] font-bold leading-none">{bagCount}</span>
            </span>
          </div>
          <span className="font-label text-[11px] font-bold leading-none">Bag</span>
        </button>
      </div>
    </nav>
  );
}
