import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PolicyKey } from '../types';

interface PolicyModalProps {
  activeTab: PolicyKey | null;
  onChangeTab: (tab: PolicyKey) => void;
  onClose: () => void;
}

const POLICY_COPY: Record<PolicyKey, { label: string; text: string }> = {
  shipping: {
    label: 'Free Shipping',
    text: 'Free All-India delivery on every order with zero hidden shipping charges. Parcels are dispatched within 24 hours from our Dwarka Sector 1, New Delhi store and arrive in 3–5 days.',
  },
  exchange: {
    label: '7-Day Exchange',
    text: 'Easy 7-day size or defect exchange. Keep the original tags intact and message us on WhatsApp (9649055361) with your Order ID and unboxing video for instant support.',
  },
  privacy: {
    label: 'Privacy',
    text: 'Your name, phone number, and delivery address are used solely to dispatch your parcel and share WhatsApp tracking updates. No login or account is required.',
  },
};

export function PolicyModal({ activeTab, onChangeTab, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/70 p-4 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
        className="w-full max-w-[400px] bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
          <h3 id="policy-modal-title" className="font-headline text-lg font-bold text-on-surface">
            Store Policies
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy modal"
            className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-3 border-b border-outline-variant" role="tablist">
          {(['shipping', 'exchange', 'privacy'] as PolicyKey[]).map((key) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeTab(key)}
                className={`min-h-[44px] px-2 font-label text-xs font-bold transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {POLICY_COPY[key].label}
              </button>
            );
          })}
        </div>

        <div className="p-5">
          <p className="font-body text-sm leading-relaxed text-on-surface-variant">
            {POLICY_COPY[activeTab].text}
          </p>
        </div>
      </div>
    </div>
  );
}
