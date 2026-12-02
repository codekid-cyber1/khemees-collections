'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import {
  Product,
  buildWhatsAppProductUrl,
  formatNaira,
} from '@/lib/catalog';
import ScarfTrioArtwork from './ScarfTrioArtwork';

interface ProductCardProps {
  product: Product;
  onAddToBag: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToBag,
  onQuickView,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col rounded-2xl border border-[#EAE6E8] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DEC9CF] hover:shadow-md">
      {/* Square Neutral Studio Image Frame */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#ECEAE7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
      >
        {product.visualType === 'swatch-trio' || !product.image || imageError ? (
          <ScarfTrioArtwork />
        ) : (
          <Image
            src={product.image}
            alt={`${product.name} — ${product.colorName}`}
            fill
            priority
            decoding="sync"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </button>

      {/* Clean Unboxed Metadata, Title & Tabular Naira Price */}
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A6A6E]">
          {product.category}
          {product.tag ? ` · ${product.tag}` : ''}
        </p>

        <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#1E1E1E]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left transition-colors hover:text-[#A85D6D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 text-[16px] font-semibold text-[#1E1E1E] tabular-nums">
          {formatNaira(product.price)}
        </p>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 pt-0.5 sm:flex-nowrap">
          <a
            href={buildWhatsAppProductUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#A85D6D] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#934D5C] sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
            aria-label={`Add ${product.name} to Bag`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#E4DFE1] bg-white px-3.5 py-2 text-xs font-medium text-[#1E1E1E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#A85D6D] hover:bg-[#FAF5F6] sm:text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            <ShoppingBag
              className="h-4 w-4 shrink-0 text-[#A85D6D]"
              aria-hidden="true"
            />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  );
}
