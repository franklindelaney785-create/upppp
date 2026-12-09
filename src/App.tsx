import React, { useEffect, useState } from 'react';
import { INITIAL_ESTATE_SALES, STORE_ITEMS } from '../shared/catalog';
import type { CartItem, EstateSale, OrderRecord, SaleRsvpRecord, StoreItem } from '../shared/types';
import { AboutValuesSection } from './components/AboutValuesSection';
import { CartDrawer } from './components/CartDrawer';
import { ConciergeSection } from './components/ConciergeSection';
import { EstateSalesSection } from './components/EstateSalesSection';
import { HeroSection } from './components/HeroSection';
import { LivingShowcaseSection } from './components/LivingShowcaseSection';
import { Navbar } from './components/Navbar';
import { NewsletterFooter } from './components/NewsletterFooter';
import { OnlineStoreSection } from './components/OnlineStoreSection';

const BAG_STORAGE_KEY = 'cessi_triplett_bag_v1';

export default function App() {
  const [sales, setSales] = useState<EstateSale[]>(INITIAL_ESTATE_SALES);
  const [storeItems, setStoreItems] = useState<StoreItem[]>(STORE_ITEMS);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CartItem[];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      try {
        const [salesRes, storeRes] = await Promise.all([fetch('/api/sales'), fetch('/api/store')]);
        if (!cancelled && salesRes.ok) {
          const sData = await salesRes.json();
          if (Array.isArray(sData.sales)) setSales(sData.sales);
        }
        if (!cancelled && storeRes.ok) {
          const iData = await storeRes.json();
          if (Array.isArray(iData.items)) setStoreItems(iData.items);
        }
      } catch {
        // Fallback to initial seeded catalog if offline
      }
    }
    hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  function scrollToConcierge() {
    const el = document.getElementById('concierge');
    if (el) {
      el.scrollIntoView({ behavior: 'auto' });
    }
  }

  function handleRsvpSuccess(updatedSale: EstateSale, _rsvp: SaleRsvpRecord) {
    setSales((prev) => prev.map((s) => (s.id === updatedSale.id ? updatedSale : s)));
  }

  function handleAddToCart(item: StoreItem) {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        const nextQty = Math.min(item.inStock, existing.quantity + 1);
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: nextQty } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function handleUpdateQty(itemId: string, delta: number) {
    setCartItems((prev) =>
      prev
        .map((entry) => {
          if (entry.item.id !== itemId) return entry;
          const nextQty = Math.min(entry.item.inStock, entry.quantity + delta);
          return { ...entry, quantity: nextQty };
        })
        .filter((entry) => entry.quantity > 0)
    );
  }

  function handleRemoveItem(itemId: string) {
    setCartItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }

  function handleOrderSuccess(_order: OrderRecord, updatedInventory: StoreItem[]) {
    setStoreItems(updatedInventory);
    setCartItems([]);
  }

  const cartCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const showcaseSuites = storeItems.filter((item) => item.gallerySpotlight);

  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#141D18] flex flex-col">
      <Navbar onOpenConsultation={scrollToConcierge} />

      <main className="flex-1">
        <HeroSection onOpenConsultation={scrollToConcierge} />

        <LivingShowcaseSection suites={showcaseSuites} onAddToCart={handleAddToCart} />

        <EstateSalesSection sales={sales} onRsvpSuccess={handleRsvpSuccess} />

        <OnlineStoreSection
          items={storeItems}
          cartCount={cartCount}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setCartOpen(true)}
        />

        <ConciergeSection />

        <AboutValuesSection />
      </main>

      <NewsletterFooter onOpenConsultation={scrollToConcierge} />

      <CartDrawer
        open={cartOpen}
        cartItems={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
