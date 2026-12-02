'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BagItem,
  STORE_ADDRESS,
  buildWhatsAppBagUrl,
  calculateBagTotals,
  formatNaira,
} from '@/lib/catalog';
import ScarfTrioArtwork from './ScarfTrioArtwork';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
}

export default function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: BagDrawerProps) {
  const { totalItems, subtotal } = calculateBagTotals(items);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="bag-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp order bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EFEAED] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-5 w-5 text-[#A85D6D]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#1E1E1E]">
                  Order Bag ({totalItems})
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#5A5456] transition-colors hover:bg-[#FAF5F6] hover:text-[#1E1E1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B46A7A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5E6E4] text-[#A85D6D]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-[#1E1E1E]">
                    Your order bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#5A5456]">
                    Add modest wear pieces to bundle your order, or click Order
                    via WhatsApp directly on any item.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-3.5 border-b border-[#F2ECEE] pb-4 last:border-b-0"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#ECEAE7]">
                        {item.product.visualType === 'swatch-trio' ||
                        !item.product.image ? (
                          <ScarfTrioArtwork />
                        ) : (
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-top"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#1E1E1E]">
                              {item.product.name}
                            </p>
                            <p className="text-xs text-[#6B6366]">
                              Size: {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(item.product.id, item.size)
                            }
                            aria-label={`Remove ${item.product.name} from bag`}
                            className="rounded p-1 text-[#7D7477] transition-colors hover:bg-[#FAF5F6] hover:text-[#B46A7A] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#E4DFE1]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.product.id,
                                  item.size,
                                  -1
                                )
                              }
                              aria-label={`Decrease quantity of ${item.product.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1E1E1E] hover:bg-[#FAF5F6] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-[28px] text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.product.id, item.size, 1)
                              }
                              aria-label={`Increase quantity of ${item.product.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1E1E1E] hover:bg-[#FAF5F6] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <p className="text-sm font-bold text-[#1E1E1E] tabular-nums">
                            {formatNaira(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#EFEAED] bg-[#FAF7F8] px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#5A5456]">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold text-[#1E1E1E] tabular-nums">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6B6366]">
                  Pickup available at {STORE_ADDRESS} or nationwide delivery via
                  WhatsApp.
                </p>

                <a
                  href={buildWhatsAppBagUrl(items)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#A85D6D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#934D5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Complete Order on WhatsApp</span>
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
