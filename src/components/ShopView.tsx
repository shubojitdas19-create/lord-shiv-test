import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import type { CategorySlug, Product } from '../types';
import { PRODUCTS } from '../data/store';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  activeCategory: CategorySlug;
  searchQuery: string;
  onCategoryChange: (cat: CategorySlug) => void;
  onSearchChange: (q: string) => void;
  onBackHome: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onOpenProductDetail: (product: Product) => void;
}

const FILTER_TABS: { id: CategorySlug; label: string }[] = [
  { id: 'all', label: 'All Deals' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'kids', label: 'Kids' },
  { id: 'winter', label: 'Winter' },
  { id: 'party', label: 'Party Wear' },
  { id: 'under-499', label: 'Under ₹499' },
  { id: 'under-999', label: 'Under ₹999' },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';

export function ShopView({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onBackHome,
  onAddToBag,
  onOpenProductDetail,
}: ShopViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.categories.includes(activeCategory);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categories.some((c) => c.includes(q));
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount') {
      return [...list].sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="self-start inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface">
              Shop Wholesale &amp; Retail Collection
            </h1>
            <p className="font-body text-sm text-on-surface-variant">
              Showing {filtered.length} {filtered.length === 1 ? 'item' : 'items'} &bull; Free All-India Delivery &amp; COD
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="font-label text-xs font-bold text-on-surface-variant whitespace-nowrap">
              Sort:
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] px-3 rounded-lg bg-surface-container-lowest border border-outline-variant font-label text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="featured">Best Sellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inline Search + Filter Tabs */}
      <div className="flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search suits, hoodies, coat pant..."
            aria-label="Filter catalog products"
            className="w-full min-h-[44px] pl-10 pr-10 rounded-full bg-surface-container-lowest border border-outline-variant font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex overflow-x-auto gap-2 pb-1 no-scrollbar" role="tablist" aria-label="Filter by category">
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.id)}
                className={`min-h-[44px] px-4 rounded-full font-label text-xs font-bold shrink-0 whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-brand-amber'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-lg font-bold text-on-surface">
            No matching deals found
          </p>
          <p className="font-body text-sm text-on-surface-variant max-w-sm">
            Try clearing your search or switching to another category to see all wholesale fashion deals.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('all');
            }}
            className="min-h-[44px] px-5 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
              onOpenDetail={onOpenProductDetail}
            />
          ))}
        </div>
      )}
    </main>
  );
}
