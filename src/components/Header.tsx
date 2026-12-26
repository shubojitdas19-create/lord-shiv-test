import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { CategorySlug, PageView } from '../types';
import { STORE_IMAGES, STORE_INFO } from '../data/store';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentView: PageView;
  bagCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onNavigate: (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => void;
  onOpenMenu: () => void;
  onOpenBag: () => void;
}

export function Header({
  currentView,
  bagCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onOpenMenu,
  onOpenBag,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
    setSearchOpen(false);
  };

  return (
    <>
      <div className="bg-primary text-on-primary px-3 py-2 text-center">
        <p className="font-label text-xs font-bold tracking-wide">
          FREE SHIPPING ALL INDIA &bull; COD AVAILABLE &bull; LIVE: 10:30 AM, 3 PM, 6 PM
        </p>
      </div>

      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex items-center justify-between min-h-[56px] md:min-h-[68px] px-3 md:px-6 lg:px-8 gap-2 md:gap-8">
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors duration-[180ms] shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home', { anchor: 'top' })}
              className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded-full pr-1"
            >
              <SafeImage
                src={STORE_IMAGES.logo}
                alt="Lord Shiv Collection logo"
                fallbackTitle="LS"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border border-outline-variant shrink-0"
              />
              <span className="font-headline text-lg md:text-xl font-bold text-on-surface leading-tight whitespace-nowrap shrink-0">
                <span className="md:hidden">{STORE_INFO.shortName}</span>
                <span className="hidden md:inline">{STORE_INFO.name}</span>
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('home', { anchor: 'top' })}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-[180ms] ${
                currentView === 'home'
                  ? 'text-on-surface border-brand-amber-dark'
                  : 'border-transparent hover:text-on-surface'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'all' })}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-[180ms] ${
                currentView === 'shop'
                  ? 'text-on-surface border-brand-amber-dark'
                  : 'border-transparent hover:text-on-surface'
              }`}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', { anchor: 'live-sale' })}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-live-red transition-colors duration-[180ms]"
            >
              Live Sale
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'under-999' })}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-brand-amber-dark transition-colors duration-[180ms]"
            >
              Under ₹999
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-[180ms] ${
                currentView === 'contact'
                  ? 'text-on-surface border-brand-amber-dark'
                  : 'border-transparent hover:text-on-surface'
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-1 md:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Close search bar' : 'Toggle search bar'}
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors duration-[180ms]"
            >
              {searchOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Search className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors duration-[180ms]"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-brand-amber-dark text-on-brand-amber-dark tabular-nums"
              >
                <span className="font-label text-[11px] font-bold leading-none">{bagCount}</span>
              </span>
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="px-4 md:px-6 lg:px-8 pb-3 pt-2 border-t border-outline-variant bg-surface-container-lowest">
            <form
              onSubmit={handleSubmit}
              role="search"
              className="max-w-2xl mx-auto flex items-center w-full min-h-[44px] bg-surface-container-low border border-outline-variant rounded-full pl-4 pr-1 focus-within:border-primary focus-within:bg-surface-container-lowest transition-colors duration-[180ms]"
            >
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search fashion deals"
                placeholder="Search suits, hoodies, coat pant..."
                className="w-full bg-transparent border-0 p-0 font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-[180ms] shrink-0"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        )}
      </header>
    </>
  );
}
