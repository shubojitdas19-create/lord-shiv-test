import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Navigation,
  Phone,
  PlayCircle,
  Store,
  Video,
} from 'lucide-react';
import { STORE_INFO, getWhatsAppUrl } from '../data/store';
import { WhatsAppIcon } from './Icons';

interface ContactViewProps {
  onBackHome: () => void;
}

export function ContactView({ onBackHome }: ContactViewProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Women Suits & Kurtis');
  const [preferredSlot, setPreferredSlot] = useState('10:30 AM – 12:30 PM');

  const handleVideoCallRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Lord Shiv Collection! I'd like to book a WhatsApp Video Call shopping slot.\nName: ${name || 'Customer'}\nInterested in: ${category}\nPreferred time: ${preferredSlot}`;
    const link = document.createElement('a');
    link.href = getWhatsAppUrl(message);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 flex flex-col gap-6">
      <button
        type="button"
        onClick={onBackHome}
        className="self-start inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <div>
        <span className="font-label text-xs font-bold text-brand-amber-dark uppercase tracking-wider">
          VISIT OUR DELHI STORE
        </span>
        <h1 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface">
          Contact &amp; Dwarka Sector 1 Showroom
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          Walk in for wholesale &amp; retail pricing or book a live video call from anywhere in India.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="w-12 h-12 rounded-xl bg-brand-amber-soft text-on-brand-amber-soft inline-flex items-center justify-center shrink-0">
              <Store className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-xl font-bold text-on-surface">
                Lord Shiv Collection — Showroom
              </h2>
              <p className="font-body text-sm text-on-surface-variant">{STORE_INFO.address}</p>
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-whatsapp-green-deep pt-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {STORE_INFO.hours} (All Days)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <a
              href={`tel:+${STORE_INFO.phoneIntl}`}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-lg bg-primary text-on-primary font-label text-xs font-bold hover:bg-primary-hover transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {STORE_INFO.phone}</span>
            </a>
            <a
              href={getWhatsAppUrl('Hi Lord Shiv Collection, I have a question about an order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-xs font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-lg bg-surface-container-low text-on-surface border border-outline-variant font-label text-xs font-bold hover:bg-surface-container transition-colors"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
            <h3 className="font-headline text-base font-bold text-on-surface">
              Daily YouTube Live Sale Schedule
            </h3>
            <div className="flex flex-wrap gap-2">
              {STORE_INFO.liveSlots.map((slot) => (
                <span
                  key={slot.label}
                  className="px-3 py-1.5 rounded-full bg-live-red-soft text-on-live-red-soft font-label text-xs font-bold tabular-nums"
                >
                  {slot.label}
                </span>
              ))}
            </div>
            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 self-start inline-flex items-center gap-1.5 font-label text-xs font-bold text-live-red hover:underline"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>Subscribe on YouTube (@lordshivcollection515)</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleVideoCallRequest}
          className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-3.5 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-brand-amber-dark shrink-0" aria-hidden="true" />
            <h2 className="font-headline text-lg font-bold text-on-surface">
              Book Video Call Shopping
            </h2>
          </div>
          <p className="font-body text-sm text-on-surface-variant">
            See suits, coat-pants, and winter stock live on WhatsApp video before placing your order.
          </p>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-on-surface">Your Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-on-surface">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option>Women Suits &amp; Kurtis</option>
              <option>Men T-Shirts &amp; Coat Pant</option>
              <option>Kids Party Wear &amp; Winter</option>
              <option>Wholesale Bulk Inquiry</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-on-surface">Preferred Slot</span>
            <select
              value={preferredSlot}
              onChange={(e) => setPreferredSlot(e.target.value)}
              className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option>10:30 AM – 12:30 PM</option>
              <option>1:00 PM – 4:00 PM</option>
              <option>4:00 PM – 7:00 PM</option>
              <option>7:00 PM – 9:30 PM</option>
            </select>
          </label>

          <button
            type="submit"
            className="mt-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Request Slot on WhatsApp</span>
          </button>
        </form>
      </div>
    </main>
  );
}
