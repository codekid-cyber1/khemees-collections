'use client';

import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryFilter,
  PRODUCTS,
  Product,
  filterProducts,
} from '@/lib/catalog';
import ProductCard from './ProductCard';

interface CatalogSectionProps {
  activeCategory: CategoryFilter;
  searchQuery: string;
  onSelectCategory: (category: CategoryFilter) => void;
  onSearchChange: (query: string) => void;
  onAddToBag: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function CatalogSection({
  activeCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onAddToBag,
  onQuickView,
}: CatalogSectionProps) {
  const visibleProducts = filterProducts(PRODUCTS, activeCategory, searchQuery);

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Section Heading & Mobile/Tablet Search Input */}
      <div className="flex flex-col gap-5 border-b border-[#EFEAED] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A5B62]">
            Modest Edit
          </p>
          <h2
            id="collections-heading"
            className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[#1E1E1E] sm:text-4xl"
          >
            Curated Collections
          </h2>
          <p className="mt-1.5 text-sm text-[#5A5456]">
            Showing{' '}
            <span className="font-semibold text-[#1E1E1E] tabular-nums">
              {visibleProducts.length}
            </span>{' '}
            {visibleProducts.length === 1 ? 'piece' : 'pieces'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>
        </div>

        {/* Inline Search Input (Visible on Mobile/Tablet & Desktop Quick Access) */}
        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D7477]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search abayas, hijabs..."
            aria-label="Filter catalog by keyword"
            className="h-10 w-full rounded-full border border-[#E4DFE1] bg-white pr-9 pl-10 text-sm text-[#1E1E1E] placeholder:text-[#8B8285] transition-colors focus:border-[#A85D6D] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#7D7477] hover:text-[#1E1E1E] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Horizontally Scrollable Category Filter Pills on Mobile/Tablet */}
      <div
        role="group"
        aria-label="Filter modest fashion by category"
        className="no-scrollbar -mx-4 mt-7 flex flex-nowrap items-center gap-2.5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:justify-center lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`min-h-[42px] rounded-full border px-5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D] ${
                isActive
                  ? 'border-[#A85D6D] bg-[#A85D6D] text-white'
                  : 'border-[#E4DFE1] bg-white text-[#4E4649] hover:border-[#A85D6D] hover:text-[#1E1E1E]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Grid or Empty State */}
      {visibleProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#EAE6E8] bg-[#FAF7F8] px-6 py-14 text-center">
          <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1E1E1E]">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-[#5A5456]">
            Try clearing your search or switching back to all collections.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onSearchChange('');
            }}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#A85D6D] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[#934D5C] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          data-testid="product-grid"
          className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
}
