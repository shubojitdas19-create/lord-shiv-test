import React, { useEffect, useState } from 'react';
import { Check, Truck, X } from 'lucide-react';
import type { Product } from '../types';
import { getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0]);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = () => {
    onAddToBag(product, selectedSize || product.sizes[0]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/70 p-4 flex items-center justify-center overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="w-full max-w-[460px] md:max-w-[740px] bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-2"
      >
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-surface-container-low">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-live-red text-on-live-red font-label text-xs font-bold tabular-nums">
            {product.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="md:hidden absolute top-3 right-3 inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-container-lowest/95 text-on-surface shadow-md"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h3 id="product-modal-title" className="font-headline text-xl font-bold text-on-surface leading-snug">
                {product.name}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="hidden md:inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="font-headline text-2xl font-bold text-on-surface">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="font-body text-base text-outline line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
              <span className="font-label text-xs font-bold text-live-red">
                Save {discount}%
              </span>
            </div>

            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            <p className="font-label text-xs font-semibold text-on-surface-variant">
              Fabric: <span className="text-on-surface">{product.fabric}</span>
            </p>

            <div className="flex flex-col gap-2 pt-1">
              <span className="font-label text-xs font-bold text-on-surface">
                Select Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] min-h-[44px] px-3 rounded-lg font-label text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-whatsapp-green-deep pt-1">
              <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Free All-India Delivery &bull; Cash on Delivery Available</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag — ₹{product.price.toLocaleString('en-IN')}</span>
              )}
            </button>
            <a
              href={getWhatsAppUrl(
                `Hi, I want to order ${product.name} (Size ${selectedSize}, ₹${product.price.toLocaleString('en-IN')})`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
