import React, { useState } from 'react';
import { Check } from 'lucide-react';
import type { Product } from '../types';
import { getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onAddToBag: (product: Product, size: string) => void;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({ product, onAddToBag, onOpenDetail }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0];
    onAddToBag(product, defaultSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onOpenDetail(product)}
      className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-[180ms] hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.shortName}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-live-red text-on-live-red font-label text-[11px] font-bold leading-none tabular-nums shadow-sm">
            {product.badge}
          </span>
        </div>

        <div className="p-3 flex flex-col gap-1">
          <h3 className="font-headline text-sm md:text-base font-semibold text-on-surface line-clamp-2 leading-snug">
            {product.name}
          </h3>
          <div className="flex flex-wrap items-baseline gap-1.5 tabular-nums pt-0.5">
            <span className="font-headline text-base md:text-lg font-bold text-on-surface">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <span className="font-body text-xs md:text-sm text-outline line-through">
              ₹{product.mrp.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="font-label text-xs font-bold text-whatsapp-green-deep">
            Free Delivery
          </span>
          <span className="font-label text-xs font-medium text-on-surface-variant">
            {product.sizes.join(' • ')}
          </span>
        </div>
      </div>

      <div className="px-3 pb-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 inline-flex items-center justify-center gap-1 min-h-[44px] px-2.5 rounded font-label text-xs font-bold transition-colors duration-[180ms] whitespace-nowrap ${
            added
              ? 'bg-whatsapp-green-deep text-on-whatsapp-green-deep'
              : 'bg-primary text-on-primary hover:bg-primary-hover'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <span>Add to Bag</span>
          )}
        </button>

        <a
          href={getWhatsAppUrl(
            `Hi, I want to order ${product.name} (₹${product.price.toLocaleString('en-IN')})`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Order ${product.shortName} on WhatsApp`}
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded bg-whatsapp-green text-on-whatsapp-green hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>
      </div>
    </article>
  );
}
