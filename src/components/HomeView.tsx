import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  ChevronRight,
  Navigation,
  PackageCheck,
  Phone,
  Play,
  PlayCircle,
  Sparkles,
  Star,
  Store,
  Tag,
  Truck,
  Zap,
} from 'lucide-react';
import type { CategorySlug, PageView, Product, SocialPlatform, SocialPost } from '../types';
import {
  CATEGORIES,
  PRODUCTS,
  SOCIAL_POSTS,
  STORE_IMAGES,
  STORE_INFO,
  getWhatsAppUrl,
} from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';
import { ProductCard } from './ProductCard';
import { LiveCountdown } from './LiveCountdown';

interface HomeViewProps {
  onNavigate: (view: PageView, opts?: { category?: CategorySlug; anchor?: string }) => void;
  onAddToBag: (product: Product, size: string) => void;
  onOpenProductDetail: (product: Product) => void;
  onOpenSocialPost: (post: SocialPost) => void;
}

export function HomeView({
  onNavigate,
  onAddToBag,
  onOpenProductDetail,
  onOpenSocialPost,
}: HomeViewProps) {
  const [socialFilter, setSocialFilter] = useState<SocialPlatform>('all');

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const featuredSocial = SOCIAL_POSTS.find((p) => p.featured)!;
  const secondarySocial = SOCIAL_POSTS.filter((p) => !p.featured);

  const showFeaturedSocial = socialFilter === 'all' || featuredSocial.platform === socialFilter;
  const visibleSecondarySocial = secondarySocial.filter(
    (p) => socialFilter === 'all' || p.platform === socialFilter
  );

  return (
    <main id="home" className="flex-1 flex flex-col gap-10 pb-12">
      {/* Bright Modern Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface-container-lowest via-surface-container-lowest to-brand-amber-soft border-b border-outline-variant px-4 md:px-6 lg:px-8 py-7 md:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-brand-amber/15 blur-3xl hero-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 -left-16 w-48 h-48 rounded-full bg-brand-amber-soft blur-2xl opacity-70"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-24 h-24 text-brand-amber/20"
          viewBox="0 0 100 100"
          fill="none"
        >
          <pattern id="hero-dots-mobile" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.5" fill="currentColor" />
          </pattern>
          <rect width="100" height="100" fill="url(#hero-dots-mobile)" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4 hero-enter">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-amber-soft border border-brand-amber text-on-brand-amber-soft shadow-xs">
                <Zap className="w-4 h-4 text-brand-amber-dark shrink-0" aria-hidden="true" />
                <span className="font-label text-xs font-bold tabular-nums">STARTING AT ₹99</span>
              </span>

              <a
                href="#live-sale"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-live-red-soft border border-live-red/20 text-on-live-red-soft hover:border-live-red/40 transition-colors"
              >
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="live-beacon-ring absolute inline-flex h-full w-full rounded-full bg-live-red" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-live-red" />
                </span>
                <span className="font-label text-xs font-bold tabular-nums">LIVE 10:30 AM</span>
              </a>
            </div>

            <h1 className="font-display text-[30px] leading-[36px] md:text-[42px] md:leading-[48px] font-extrabold tracking-tight text-on-surface text-balance">
              Trendy Men, Women &amp; Kids Fashion —{' '}
              <span className="relative inline-block text-brand-amber-dark">
                Sabse Saste Deals!
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 w-full h-2 text-brand-amber/40"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 Q 100 1, 198 7"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="font-body text-sm md:text-base text-on-surface-variant text-pretty max-w-xl">
              Direct Delhi wholesale &amp; retail pricing on festive ethnic wear, menswear &amp; winter essentials.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface">
                <BadgeCheck className="w-4 h-4 text-brand-amber-dark shrink-0" aria-hidden="true" />
                10K+ Happy Buyers
              </span>
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface">
                <Truck className="w-4 h-4 text-whatsapp-green-deep shrink-0" aria-hidden="true" />
                Free Shipping
              </span>
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface">
                <Banknote className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                COD Available
              </span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'all' })}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 md:px-6 rounded-lg bg-primary text-on-primary hover:bg-primary-hover shadow-sm transition-all duration-[180ms]"
              >
                <span
                  aria-hidden="true"
                  className="live-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative font-label text-sm font-bold whitespace-nowrap">
                  Shop Collection
                </span>
                <ArrowRight
                  className="relative w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'under-999' })}
                className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 md:px-6 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-brand-amber hover:bg-surface-container-low transition-colors duration-[180ms]"
              >
                <Tag className="w-4 h-4 text-brand-amber-dark shrink-0" aria-hidden="true" />
                <span className="font-label text-sm font-bold whitespace-nowrap">Under ₹999</span>
              </button>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-6 relative hero-enter-delay">
            <div className="group relative rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-[0_14px_34px_rgba(15,23,42,0.10)]">
              <div className="relative overflow-hidden">
                <SafeImage
                  src={STORE_IMAGES.heroEditorial}
                  alt="Lord Shiv Collection men, women, and kids festive fashion showcase in Delhi boutique"
                  fallbackTitle="Lord Shiv Collection"
                  className="w-full h-64 sm:h-80 lg:h-[360px] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-primary/65 via-primary/20 to-transparent"
                />

                <div className="hero-float absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant shadow-md">
                  <Star className="w-4 h-4 text-brand-amber fill-brand-amber shrink-0" aria-hidden="true" />
                  <span className="font-label text-xs font-bold text-on-surface tabular-nums">
                    4.9 Rated &bull; Dwarka Sec-1
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-brand-amber-dark shrink-0" aria-hidden="true" />
                    <span className="font-label text-xs font-bold">Festive &amp; Daily Arrivals</span>
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-amber-dark text-on-brand-amber-dark shadow-sm font-label text-xs font-bold tabular-nums">
                    Save Up To 60%
                  </span>
                </div>
              </div>

              <div className="p-3 bg-surface-container-lowest border-t border-outline-variant grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'men' })}
                  className="flex flex-col items-center justify-center py-2 px-2 rounded-lg bg-surface-container-low border border-transparent hover:border-outline-variant transition-all"
                >
                  <span className="font-label text-xs font-semibold text-on-surface-variant">T-Shirts</span>
                  <span className="font-headline text-base font-bold text-on-surface tabular-nums">₹99</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'women' })}
                  className="flex flex-col items-center justify-center py-2 px-2 rounded-lg bg-brand-amber-soft border border-brand-amber/40 hover:border-brand-amber transition-all"
                >
                  <span className="font-label text-xs font-semibold text-on-brand-amber-soft">Suits</span>
                  <span className="font-headline text-base font-bold text-on-brand-amber-soft tabular-nums">₹499</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'party' })}
                  className="flex flex-col items-center justify-center py-2 px-2 rounded-lg bg-surface-container-low border border-transparent hover:border-outline-variant transition-all"
                >
                  <span className="font-label text-xs font-semibold text-on-surface-variant">Coat Pant</span>
                  <span className="font-headline text-base font-bold text-on-surface tabular-nums">₹1,499</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
              Shop by Category
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              Tap a category to explore deals
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'all' })}
            className="inline-flex items-center gap-1 font-label text-sm font-bold text-brand-amber-dark shrink-0 hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex lg:grid lg:grid-cols-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate('shop', { category: cat.id })}
              className={`group relative w-[152px] lg:w-auto shrink-0 snap-start bg-surface-container-lowest rounded-lg overflow-hidden flex flex-col text-left border transition-all duration-[180ms] hover:-translate-y-0.5 hover:shadow-md ${
                cat.hot ? 'border-live-red' : 'border-outline-variant hover:border-brand-amber'
              }`}
            >
              {cat.hot && (
                <span className="absolute top-2 left-2 z-10 inline-flex items-center px-2 py-0.5 rounded-full bg-live-red text-on-live-red font-label text-[11px] font-bold leading-none">
                  HOT DEALS
                </span>
              )}
              <div className="w-full h-32 lg:h-36 overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={cat.image}
                  alt={`${cat.label} fashion category`}
                  fallbackTitle={cat.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3 flex flex-col gap-0.5">
                <span className="font-headline text-base md:text-lg font-bold text-on-surface leading-tight">
                  {cat.label}
                </span>
                <span
                  className={`font-label text-xs font-semibold tabular-nums ${
                    cat.hot ? 'text-on-live-red-soft' : 'text-brand-amber-dark'
                  }`}
                >
                  {cat.priceFrom}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Daily Live Sale Lead Banner */}
      <section id="live-sale" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 scroll-mt-20">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-live-red to-brand-amber-dark text-on-live-red p-5 md:p-8 flex flex-col gap-5 shadow-md">
          <div
            aria-hidden="true"
            className="live-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-live-red-soft">
              <span className="w-2.5 h-2.5 rounded-full bg-live-red animate-pulse" aria-hidden="true" />
              <span className="font-label text-xs font-bold">LIVE DAILY</span>
            </span>

            <LiveCountdown />
          </div>

          <div className="relative flex flex-col gap-2 max-w-3xl">
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-on-live-red text-balance">
              DAILY LIVE SALE — SABSE SASTE RATES!
            </h2>
            <p className="font-body text-sm md:text-base text-on-live-red/95 text-pretty">
              Join our YouTube Live &amp; get wholesale deals directly from our Dwarka Sector 1 store.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface font-label text-xs font-bold tabular-nums">
              10:30 AM
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-amber-soft text-on-brand-amber-soft font-label text-xs font-bold tabular-nums">
              3:00 PM SPECIAL
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface font-label text-xs font-bold tabular-nums">
              6:00 PM
            </span>
          </div>

          <div className="relative flex flex-col sm:flex-row gap-3">
            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors font-label text-sm font-bold shadow-sm"
            >
              <PlayCircle className="w-5 h-5 text-live-red shrink-0" aria-hidden="true" />
              <span>Watch Live on YouTube</span>
            </a>

            <a
              href={getWhatsAppUrl('Hi! Please add me to your Daily Live Sale WhatsApp alerts.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-lg bg-whatsapp-green text-on-whatsapp-green hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors font-label text-sm font-bold shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Get WhatsApp Live Alert</span>
            </a>
          </div>
        </div>
      </section>

      {/* Trending & Best Sellers */}
      <section id="trending" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
              Trending &amp; Best Sellers
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              Wholesale rates &bull; Free Delivery &amp; COD
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'all' })}
            className="inline-flex items-center gap-1 font-label text-sm font-bold text-brand-amber-dark shrink-0 hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4 items-stretch">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
              onOpenDetail={onOpenProductDetail}
            />
          ))}
        </div>
      </section>

      {/* Mapped Social Media Feed */}
      <section
        id="social-feed"
        className="bg-surface-container-lowest border-y border-outline-variant py-8 md:py-12 px-4 md:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
                Watch &amp; Shop — Live Reels &amp; Updates
              </h2>
              <p className="font-body text-sm text-on-surface-variant">
                Tap any video card to preview and order directly on WhatsApp
              </p>
            </div>

            <div className="flex overflow-x-auto gap-2 no-scrollbar" role="tablist" aria-label="Filter social updates">
              {(
                [
                  { id: 'all', label: 'All Updates' },
                  { id: 'youtube', label: 'YouTube' },
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'facebook', label: 'Facebook' },
                ] as { id: SocialPlatform; label: string }[]
              ).map((tab) => {
                const active = socialFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSocialFilter(tab.id)}
                    className={`min-h-[44px] px-4 rounded-full font-label text-xs font-bold shrink-0 transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {showFeaturedSocial && (
            <button
              type="button"
              onClick={() => onOpenSocialPost(featuredSocial)}
              className="group relative w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden border border-outline-variant text-left bg-surface-container-low"
            >
              <SafeImage
                src={featuredSocial.image}
                alt={featuredSocial.alt}
                fallbackTitle={featuredSocial.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-live-red text-on-live-red font-label text-xs font-bold">
                {featuredSocial.badgeText}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-[180ms]">
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-5 bg-gradient-to-t from-primary via-primary/85 to-transparent flex flex-col gap-1.5">
                <span className="self-start px-2.5 py-0.5 rounded bg-live-red text-on-live-red font-label text-xs font-bold">
                  {featuredSocial.offer}
                </span>
                <span className="font-headline text-base md:text-xl font-bold text-on-primary line-clamp-2">
                  {featuredSocial.title}
                </span>
              </div>
            </button>
          )}

          {visibleSecondarySocial.length > 0 && (
            <div className="flex lg:grid lg:grid-cols-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 md:gap-4 pb-1 no-scrollbar">
              {visibleSecondarySocial.map((post) => {
                const offerClasses =
                  post.offerTone === 'red'
                    ? 'bg-live-red text-on-live-red'
                    : post.offerTone === 'green'
                    ? 'bg-whatsapp-green-soft text-on-whatsapp-green-soft'
                    : 'bg-brand-amber-soft text-on-brand-amber-soft';
                const badgeClasses =
                  post.platform === 'youtube'
                    ? 'bg-live-red text-on-live-red'
                    : 'bg-primary text-on-primary';

                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenSocialPost(post)}
                    className="group relative w-[220px] lg:w-auto aspect-[9/16] shrink-0 snap-start rounded-lg overflow-hidden border border-outline-variant text-left bg-surface-container-low"
                  >
                    <SafeImage
                      src={post.image}
                      alt={post.alt}
                      fallbackTitle={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full font-label text-xs font-bold ${badgeClasses}`}
                    >
                      {post.badgeText}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-[180ms]">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-primary via-primary/90 to-transparent flex flex-col gap-1.5">
                      <span className={`self-start px-2 py-0.5 rounded font-label text-[11px] font-bold ${offerClasses}`}>
                        {post.offer}
                      </span>
                      <span className="font-headline text-sm font-bold text-on-primary line-clamp-2">
                        {post.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Budget Deals Strip */}
      <section id="budget-deals" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="font-label text-xs font-bold text-brand-amber-dark uppercase tracking-wider">
              VALUE PICKS
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
              Budget Deals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'under-999' })}
            className="font-label text-sm font-bold text-brand-amber-dark shrink-0 hover:underline"
          >
            View All &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'under-499' })}
            className="text-left bg-brand-amber-soft border border-brand-amber/30 hover:border-brand-amber rounded-xl p-4 flex items-center justify-between gap-4 shadow-sm transition-colors"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-amber-dark text-on-brand-amber-dark font-label text-[11px] font-bold">
                  POCKET FRIENDLY
                </span>
                <span className="font-label text-xs font-bold text-on-brand-amber-soft tabular-nums">
                  From ₹99
                </span>
              </div>
              <span className="font-headline text-lg md:text-xl font-bold text-on-brand-amber-soft">
                Under ₹499 Deals
              </span>
              <span className="font-body text-sm text-on-brand-amber-soft/90">
                Cotton T-shirts, daily kurtis &amp; budget picks
              </span>
              <span className="mt-1 inline-flex items-center gap-1 font-label text-xs font-bold text-brand-amber-dark">
                <span>Shop Under ₹499</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div className="w-20 h-24 rounded-lg overflow-hidden border border-surface-container-lowest shadow-sm shrink-0 bg-surface-container-lowest">
              <SafeImage
                src={STORE_IMAGES.prodMensTshirt}
                alt="Under ₹499 cotton T-shirts"
                fallbackTitle="Under ₹499"
                className="w-full h-full object-cover"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'under-999' })}
            className="text-left bg-live-red-soft border border-live-red/20 hover:border-live-red/50 rounded-xl p-4 flex items-center justify-between gap-4 shadow-sm transition-colors"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-live-red text-on-live-red font-label text-[11px] font-bold">
                  FESTIVE &amp; WINTER
                </span>
                <span className="font-label text-xs font-bold text-on-live-red-soft tabular-nums">
                  Save 60%
                </span>
              </div>
              <span className="font-headline text-lg md:text-xl font-bold text-on-live-red-soft">
                Under ₹999 Party &amp; Winter
              </span>
              <span className="font-body text-sm text-on-live-red-soft/90">
                Designer suits, fleece hoodies &amp; kids gowns
              </span>
              <span className="mt-1 inline-flex items-center gap-1 font-label text-xs font-bold text-on-live-red-soft">
                <span>Shop Under ₹999</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div className="w-20 h-24 rounded-lg overflow-hidden border border-surface-container-lowest shadow-sm shrink-0 bg-surface-container-lowest">
              <SafeImage
                src={STORE_IMAGES.prodSuitMustard}
                alt="Party and winter outfits under ₹999"
                fallbackTitle="Under ₹999"
                className="w-full h-full object-cover"
              />
            </div>
          </button>
        </div>
      </section>

      {/* 4 Trust Cards */}
      <section id="trust-badges" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-4">
        <div>
          <span className="font-label text-xs font-bold text-whatsapp-green-deep uppercase tracking-wider">
            TRUSTED ACROSS INDIA
          </span>
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
            Why Shop With Lord Shiv Collection
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-full bg-whatsapp-green-soft text-on-whatsapp-green-soft inline-flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-low font-label text-[11px] font-bold text-on-surface-variant whitespace-nowrap">
                Safe Pay
              </span>
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface">Cash on Delivery</h3>
            <p className="font-body text-sm text-on-surface-variant">
              Pay safely in cash when your parcel arrives
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-full bg-brand-amber-soft text-on-brand-amber-soft inline-flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-low font-label text-[11px] font-bold text-on-surface-variant whitespace-nowrap">
                Zero Fee
              </span>
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface">
              Free All-India Delivery
            </h3>
            <p className="font-body text-sm text-on-surface-variant">
              No hidden shipping fee on any order
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface inline-flex items-center justify-center shrink-0">
                <BadgeCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-low font-label text-[11px] font-bold text-on-surface-variant whitespace-nowrap">
                Delhi Store
              </span>
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface">Trusted Delhi Shop</h3>
            <p className="font-body text-sm text-on-surface-variant">
              Wholesale &amp; retail store in Dwarka Sec-1
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-full bg-live-red-soft text-on-live-red-soft inline-flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-low font-label text-[11px] font-bold text-on-surface-variant whitespace-nowrap">
                Live Proof
              </span>
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface">Daily Dispatch Proof</h3>
            <p className="font-body text-sm text-on-surface-variant">
              Real packing &amp; tracking updates shared daily
            </p>
          </div>
        </div>
      </section>

      {/* Visit Our Delhi Store Card */}
      <section id="contact" className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="flex items-center flex-wrap gap-3">
              <span className="font-label text-xs font-bold text-brand-amber-dark uppercase tracking-wider">
                VISIT OUR DELHI STORE
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-whatsapp-green-soft text-on-whatsapp-green-soft font-label text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-whatsapp-green-deep" aria-hidden="true" />
                {STORE_INFO.hours}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-12 h-12 rounded-xl bg-brand-amber-soft text-on-brand-amber-soft inline-flex items-center justify-center shrink-0">
                <Store className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-xl font-bold text-on-surface">
                  Dwarka Sector 1 Showroom
                </h2>
                <p className="font-body text-sm text-on-surface-variant">{STORE_INFO.address}</p>
                <p className="font-label text-xs font-semibold text-on-surface-variant">
                  Wholesale &amp; Retail &bull; Walk-in &amp; Video Call Shopping
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 md:shrink-0">
            <a
              href={`tel:+${STORE_INFO.phoneIntl}`}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-primary text-on-primary font-label text-xs font-bold hover:bg-primary-hover transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {STORE_INFO.phone}</span>
            </a>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-surface-container-low text-on-surface border border-outline-variant font-label text-xs font-bold hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
