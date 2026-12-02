'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Check } from 'lucide-react';
import {
  BagItem,
  CategoryFilter,
  Product,
  calculateBagTotals,
} from '@/lib/catalog';
import BagDrawer from './BagDrawer';
import CatalogSection from './CatalogSection';
import Footer from './Footer';
import Header from './Header';
import HeroBanner from './HeroBanner';
import ProductModal from './ProductModal';

export default function StorefrontApp() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { totalItems } = calculateBagTotals(bagItems);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleAddToBag = useCallback(
    (product: Product, chosenSize?: string) => {
      const size = chosenSize || product.sizes[0] || 'Standard';
      setBagItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.size === size
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + 1,
          };
          return next;
        }
        return [...prev, { product, quantity: 1, size }];
      });
      showToast(`Added ${product.name} to Order Bag`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback(
    (productId: string, size: string, delta: number) => {
      setBagItems((prev) =>
        prev
          .map((item) => {
            if (item.product.id === productId && item.size === size) {
              return { ...item, quantity: item.quantity + delta };
            }
            return item;
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#1E1E1E]">
        <Header
          activeCategory={activeCategory}
          bagCount={totalItems}
          searchQuery={searchQuery}
          onSelectCategory={setActiveCategory}
          onSearchChange={setSearchQuery}
          onOpenBag={() => {
            setToastMessage(null);
            setIsBagOpen(true);
          }}
        />

        <main className="flex-1">
          <HeroBanner />
          <CatalogSection
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onSelectCategory={setActiveCategory}
            onSearchChange={setSearchQuery}
            onAddToBag={(product) => handleAddToBag(product)}
            onQuickView={setQuickViewProduct}
          />
        </main>

        <Footer onSelectCategory={setActiveCategory} />

        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToBag={handleAddToBag}
        />

        <BagDrawer
          isOpen={isBagOpen}
          items={bagItems}
          onClose={() => setIsBagOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />

        {/* Subtle Bag Feedback Notification */}
        {toastMessage && !isBagOpen && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-[#E8D5DA] bg-white px-5 py-3 text-sm font-medium text-[#1E1E1E] shadow-lg"
          >
            <Check className="h-4 w-4 text-[#A85D6D]" aria-hidden="true" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsBagOpen(true);
              }}
              className="ml-1 text-xs font-semibold text-[#A85D6D] underline underline-offset-2 cursor-pointer"
            >
              View Bag
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
