import React, { useState } from 'react';
import { ArrowLeft, Banknote, CheckCircle2, Smartphone, Truck } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types';
import { getWhatsAppUrl } from '../data/store';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface CheckoutViewProps {
  items: CartItem[];
  onBackShop: () => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export function CheckoutView({ items, onBackShop, onPlaceOrder }: CheckoutViewProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'whatsapp'>('cod');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !pincode.trim()) {
      setError('Please fill in your name, phone number, delivery address, and pincode.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number for delivery updates.');
      return;
    }
    setError('');
    const order: OrderRecord = {
      id: `LSC-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim() || 'India',
      pincode: pincode.trim(),
      paymentMethod,
      items: [...items],
      total: subtotal,
    };
    onPlaceOrder(order);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    const waText = `Hi Lord Shiv Collection! My order ${confirmedOrder.id} is placed.\nName: ${confirmedOrder.customerName}\nPhone: ${confirmedOrder.phone}\nAddress: ${confirmedOrder.address}, ${confirmedOrder.city} - ${confirmedOrder.pincode}\nPayment: ${confirmedOrder.paymentMethod.toUpperCase()}\nTotal: ₹${confirmedOrder.total.toLocaleString('en-IN')}\nItems:\n${confirmedOrder.items
      .map((i) => `• ${i.name} (${i.size}) x${i.qty}`)
      .join('\n')}`;

    return (
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 md:px-6 py-10">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 flex flex-col items-center text-center gap-4 shadow-sm">
          <span className="w-14 h-14 rounded-full bg-whatsapp-green-soft text-on-whatsapp-green-soft inline-flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </span>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface">
            Order #{confirmedOrder.id} Confirmed
          </h1>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Thank you, {confirmedOrder.customerName}. Your parcel is scheduled for dispatch within 24 hours from our Dwarka Sector 1 store.
          </p>

          <div className="w-full text-left bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Total Amount</span>
              <span className="font-headline font-bold text-on-surface tabular-nums">
                ₹{confirmedOrder.total.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Payment Mode</span>
              <span className="font-label font-bold text-on-surface uppercase">
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : confirmedOrder.paymentMethod === 'upi'
                  ? 'UPI on WhatsApp'
                  : 'Order on WhatsApp'}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-on-surface-variant shrink-0">Delivery To</span>
              <span className="text-right font-medium text-on-surface">
                {confirmedOrder.address}, {confirmedOrder.city} - {confirmedOrder.pincode}
              </span>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={getWhatsAppUrl(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-lg bg-whatsapp-green text-on-whatsapp-green font-label text-sm font-bold hover:bg-whatsapp-green-deep hover:text-on-whatsapp-green-deep transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onBackShop}
              className="flex-1 inline-flex items-center justify-center min-h-[48px] px-4 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 flex flex-col gap-5">
      <button
        type="button"
        onClick={onBackShop}
        className="self-start inline-flex items-center gap-1.5 font-label text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Shop</span>
      </button>

      <div>
        <h1 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface">
          Fast Checkout
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          No account needed &bull; Free All-India Delivery &amp; Cash on Delivery
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-lg font-bold text-on-surface">Your bag is empty</p>
          <button
            type="button"
            onClick={onBackShop}
            className="min-h-[44px] px-5 rounded-lg bg-primary text-on-primary font-label text-sm font-bold"
          >
            Browse Deals
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-4 shadow-sm"
          >
            <h2 className="font-headline text-lg font-bold text-on-surface">Delivery Details</h2>

            {error && (
              <div className="px-3.5 py-2.5 rounded-lg bg-live-red-soft text-on-live-red-soft font-label text-xs font-bold border border-live-red/20">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold text-on-surface">Full Name *</span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold text-on-surface">Mobile Number *</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit WhatsApp number"
                  className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold text-on-surface">Full Delivery Address *</span>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Flat no., Street, Landmark"
                className="p-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold text-on-surface">City / State</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New Delhi"
                  className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold text-on-surface">Pincode *</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="110045"
                  className="min-h-[44px] px-3 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <span className="font-label text-xs font-bold text-on-surface">Payment Method</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-lg border font-label text-xs font-bold transition-colors ${
                    paymentMethod === 'cod'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Cash on Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-lg border font-label text-xs font-bold transition-colors ${
                    paymentMethod === 'upi'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>UPI Transfer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-lg border font-label text-xs font-bold transition-colors ${
                    paymentMethod === 'whatsapp'
                      ? 'bg-whatsapp-green text-on-whatsapp-green border-whatsapp-green-deep'
                      : 'bg-surface text-on-surface border-outline-variant hover:border-whatsapp-green-deep'
                  }`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Pay</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg bg-primary text-on-primary font-label text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              Place Order — ₹{subtotal.toLocaleString('en-IN')}
            </button>
          </form>

          <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-4 shadow-sm">
            <h2 className="font-headline text-lg font-bold text-on-surface">
              Order Summary ({items.reduce((s, i) => s + i.qty, 0)})
            </h2>

            <div className="flex flex-col gap-3 max-h-[320px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex items-center gap-3">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="w-14 h-16 rounded object-cover border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-headline text-sm font-bold text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-label text-xs text-on-surface-variant tabular-nums">
                      Size {item.size} &bull; Qty {item.qty}
                    </p>
                  </div>
                  <span className="font-headline text-sm font-bold text-on-surface tabular-nums shrink-0">
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-outline-variant flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="font-semibold tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">All-India Shipping</span>
                <span className="font-label text-xs font-bold text-whatsapp-green-deep">FREE</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-outline-variant">
                <span className="font-headline text-base font-bold text-on-surface">Total Payable</span>
                <span className="font-headline text-lg font-bold text-on-surface tabular-nums">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-whatsapp-green-deep bg-whatsapp-green-soft/60 px-3 py-2 rounded-lg">
              <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Dispatched in 24 hrs from Dwarka Sector 1, New Delhi</span>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
