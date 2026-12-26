import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { SocialPost } from '../types';
import { STORE_INFO, getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface VideoModalProps {
  post: SocialPost | null;
  onClose: () => void;
  onViewShop: () => void;
}

export function VideoModal({ post, onClose, onViewShop }: VideoModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;

  const platformUrl =
    post.platform === 'youtube'
      ? STORE_INFO.youtubeUrl
      : post.platform === 'instagram'
      ? STORE_INFO.instagramUrl
      : STORE_INFO.facebookUrl;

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
        aria-labelledby="video-modal-title"
        className="w-full max-w-[400px] bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
          <span className="font-label text-sm font-bold text-live-red">{post.platformLabel}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] bg-primary">
          <SafeImage
            src={post.image}
            alt={post.alt}
            fallbackTitle={post.title}
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-brand-amber-soft text-on-brand-amber-soft font-label text-xs font-bold shadow-sm">
            {post.offer}
          </span>
        </div>

        <div className="p-4 flex flex-col gap-3">
          <h3 id="video-modal-title" className="font-headline text-lg font-bold text-on-surface">
            {post.title}
          </h3>
          <div className="flex flex-col gap-2">
            <a
              href={getWhatsAppUrl(
                `Hi Lord Shiv Collection, I want to order: ${post.title} (${post.offer})`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order This Outfit on WhatsApp</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={platformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-surface-container-low text-on-surface border border-outline-variant font-label text-xs font-bold hover:bg-surface-container transition-colors"
              >
                <span>Open {post.badgeText}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewShop();
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-primary text-on-primary font-label text-xs font-bold hover:bg-primary-hover transition-colors"
              >
                View in Shop
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
