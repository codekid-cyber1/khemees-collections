'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import {
  Product,
  buildWhatsAppProductUrl,
  formatNaira,
} from '@/lib/catalog';
import ScarfTrioArtwork from './ScarfTrioArtwork';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToBag,
}: ProductModalProps) {
  const [sizeByProduct, setSizeByProduct] = useState<Record<string, string>>(
    {}
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const activeSize = product
    ? sizeByProduct[product.id] ?? product.sizes[0] ?? 'Standard'
    : 'Standard';
  const imageError = product ? Boolean(failedImages[product.id]) : false;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-xl border border-[#EAE6E8] bg-white shadow-xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE6E8] bg-white/95 text-[#1E1E1E] transition-colors hover:bg-[#FAF5F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B46A7A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-square bg-[#ECEAE7]">
              {product.visualType === 'swatch-trio' ||
              !product.image ||
              imageError ? (
                <ScarfTrioArtwork />
              ) : (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [product.id]: true,
                    }))
                  }
                  className="object-cover object-top"
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A6A6E]">
                  {product.category}
                  {product.tag ? ` · ${product.tag}` : ''}
                </p>

                <h2
                  id="product-modal-title"
                  className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[#1E1E1E]"
                >
                  {product.name}
                </h2>

                <p className="mt-2 text-xl font-semibold text-[#1E1E1E] tabular-nums">
                  {formatNaira(product.price)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#4E4649]">
                  {product.description}
                </p>

                <div className="mt-4 space-y-1 text-xs text-[#5A5456]">
                  <p>
                    <span className="font-semibold text-[#1E1E1E]">
                      Fabric:
                    </span>{' '}
                    {product.fabric}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1E1E1E]">Color:</span>{' '}
                    {product.colorName}
                  </p>
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1E1E1E]">
                    Select Size
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = activeSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSizeByProduct((prev) => ({
                              ...prev,
                              [product.id]: size,
                            }))
                          }
                          className={`min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D] ${
                            isSelected
                              ? 'border-[#A85D6D] bg-[#F5E6E4] text-[#7B3D4A]'
                              : 'border-[#E4DFE1] bg-white text-[#1E1E1E] hover:border-[#A85D6D]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppProductUrl(product, activeSize)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A85D6D] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#934D5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product, activeSize);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E4DFE1] bg-white px-4 py-2.5 text-sm font-medium text-[#1E1E1E] transition-colors hover:border-[#A85D6D] hover:bg-[#FAF5F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
                >
                  <ShoppingBag
                    className="h-4 w-4 text-[#A85D6D]"
                    aria-hidden="true"
                  />
                  <span>Add to Bag</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
