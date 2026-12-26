import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type {
  CartItem,
  CategorySlug,
  OrderRecord,
  PageView,
  PolicyKey,
  Product,
  SocialPost,
} from './types';
import { INITIAL_CART } from './data/store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileDrawer } from './components/MobileDrawer';
import { CartDrawer } from './components/CartDrawer';
import { VideoModal } from './components/VideoModal';
import { PolicyModal } from './components/PolicyModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { CheckoutView } from './components/CheckoutView';
import { ContactView } from './components/ContactView';

const CART_STORAGE_KEY = 'lsc_bag_v1';
const ORDERS_STORAGE_KEY = 'lsc_orders_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART;
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : INITIAL_CART;
  } catch {
    return INITIAL_CART;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const bagCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleNavigate = (
    view: PageView,
    opts?: { category?: CategorySlug; anchor?: string }
  ) => {
    if (opts?.category) {
      setActiveCategory(opts.category);
    }
    setCurrentView(view);

    if (opts?.anchor && opts.anchor !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(opts.anchor!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setActiveCategory('all');
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (product: Product, size: string) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.shortName,
          price: product.price,
          size,
          image: product.image,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${product.shortName} (Size ${size}) to bag`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem(ORDERS_STORAGE_KEY) || '[]'
      ) as OrderRecord[];
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([order, ...existing])
      );
    } catch {
      // Ignore storage errors
    }
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface pb-[72px] md:pb-0">
      <Header
        currentView={currentView}
        bagCount={bagCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={handleNavigate}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      {currentView === 'home' && (
        <HomeView
          onNavigate={handleNavigate}
          onAddToBag={handleAddToBag}
          onOpenProductDetail={setSelectedProduct}
          onOpenSocialPost={setSelectedPost}
        />
      )}

      {currentView === 'shop' && (
        <ShopView
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onBackHome={() => handleNavigate('home', { anchor: 'top' })}
          onAddToBag={handleAddToBag}
          onOpenProductDetail={setSelectedProduct}
        />
      )}

      {currentView === 'checkout' && (
        <CheckoutView
          items={cartItems}
          onBackShop={() => handleNavigate('shop', { category: 'all' })}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {currentView === 'contact' && (
        <ContactView onBackHome={() => handleNavigate('home', { anchor: 'top' })} />
      )}

      <Footer onNavigate={handleNavigate} onOpenPolicy={setActivePolicy} />

      <MobileBottomNav
        currentView={currentView}
        bagCount={bagCount}
        onNavigate={handleNavigate}
        onOpenBag={() => setBagOpen(true)}
      />

      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <CartDrawer
        open={bagOpen}
        items={cartItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => handleNavigate('checkout')}
        onBrowseShop={() => handleNavigate('shop', { category: 'all' })}
      />

      <VideoModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onViewShop={() => handleNavigate('shop', { category: 'all' })}
      />

      <PolicyModal
        activeTab={activePolicy}
        onChangeTab={setActivePolicy}
        onClose={() => setActivePolicy(null)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary shadow-xl font-label text-xs font-bold whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-whatsapp-green shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
