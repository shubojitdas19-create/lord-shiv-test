import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types';
import { getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onCheckout: () => void;
  onBrowseShop: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onBrowseShop,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const summaryLines = items
    .map((item) => `• ${item.name} (Size ${item.size}) x${item.qty} = ₹${(item.price * item.qty).toLocaleString('en-IN')}`)
    .join('\n');

  const waMessage = `Hi Lord Shiv Collection! I want to order my bag (${totalItems} items, ₹${subtotal.toLocaleString('en-IN')}):\n${summaryLines}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="w-full max-w-[380px] h-full bg-surface-container-lowest border-l border-outline-variant flex flex-col justify-between shadow-2xl"
      >
        <div>
          <div className="p-4 border-b border-outline-variant flex items-center justify-between">
            <h2 id="cart-drawer-title" className="font-headline text-lg font-bold text-on-surface">
              Your Shopping Bag
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="bg-whatsapp-green-soft text-on-whatsapp-green-soft px-4 py-2 text-center">
            <p className="font-label text-xs font-bold">
              You qualify for FREE All-India Delivery!
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="font-headline text-lg font-bold text-on-surface">Your bag is empty</p>
              <p className="font-body text-sm text-on-surface-variant max-w-[240px]">
                Add suits, menswear, kids gowns, or ₹99 loot deals to get started.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-2 min-h-[44px] px-5 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex gap-3 p-3 rounded-lg border border-outline-variant bg-surface"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fallbackTitle={item.name}
                  className="w-16 h-20 rounded object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-headline text-sm font-bold text-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-label text-xs font-semibold text-on-surface-variant tabular-nums">
                        Size: {item.size} &bull; ₹{item.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.size)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-outline hover:text-live-red hover:bg-live-red-soft transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.productId, item.size, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-label text-sm font-bold text-on-surface tabular-nums min-w-[24px] text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.productId, item.size, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-outline-variant flex flex-col gap-2.5 bg-surface-container-lowest">
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-on-surface-variant">Shipping (All India)</span>
              <span className="font-label text-xs font-bold text-whatsapp-green-deep">FREE</span>
            </div>
            <div className="flex items-center justify-between pb-1">
              <span className="font-headline text-base font-semibold text-on-surface">Subtotal</span>
              <span className="font-headline text-lg font-bold text-on-surface tabular-nums">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-4 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              Proceed to Checkout &rarr;
            </button>
            <a
              href={getWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order Full Bag on WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
