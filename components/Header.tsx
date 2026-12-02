'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryFilter,
  STORE_NAME,
  buildWhatsAppGeneralUrl,
} from '@/lib/catalog';

interface HeaderProps {
  activeCategory: CategoryFilter;
  bagCount: number;
  searchQuery: string;
  onSelectCategory: (category: CategoryFilter) => void;
  onSearchChange: (query: string) => void;
  onOpenBag: () => void;
}

export default function Header({
  activeCategory,
  bagCount,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const desktopInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (desktopSearchOpen) {
      desktopInputRef.current?.focus();
    }
  }, [desktopSearchOpen]);

  const handleCategoryClick = (category: CategoryFilter) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFEAED] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Stacked Two-Line Editorial Brand Logo */}
        <a
          href="#top"
          onClick={() => onSelectCategory('All')}
          aria-label={STORE_NAME}
          className="flex flex-col items-center leading-none shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
        >
          <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#7D6C43] sm:text-[27px]">
            Khemees
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1E1E1E] sm:text-[11px]">
            Collections
          </span>
        </a>

        {/* Desktop Centered Navigation Links */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center gap-7"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A85D6D] ${
                  isActive
                    ? 'text-[#1E1E1E] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#A85D6D]'
                    : 'text-[#5A5456] hover:text-[#1E1E1E]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Desktop (Search + Bag + WhatsApp Pill) | Mobile/Tablet (Bag + Hamburger) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setDesktopSearchOpen((prev) => !prev)}
            aria-expanded={desktopSearchOpen}
            aria-controls="desktop-search-bar"
            aria-label="Search collections"
            className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1E1E1E] transition-colors hover:bg-[#FAF5F6] hover:text-[#A85D6D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open order bag with ${bagCount} items`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E6E0E2] bg-white px-3 text-xs font-medium text-[#1E1E1E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#A85D6D] hover:bg-[#FAF5F6] sm:px-3.5 sm:text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            <ShoppingBag
              className="h-4 w-4 shrink-0 text-[#A85D6D]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#A85D6D] px-1.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
              {bagCount}
            </span>
          </button>

          {/* Sleek WhatsApp Pill on Desktop Only */}
          <a
            href={buildWhatsAppGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex h-10 items-center gap-2 rounded-full bg-[#A85D6D] px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#934D5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          {/* Hamburger Menu on Tablet & Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen
                ? `Close ${STORE_NAME} menu`
                : `Open ${STORE_NAME} menu`
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E0E2] text-[#1E1E1E] transition-colors hover:bg-[#FAF5F6] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      {desktopSearchOpen && (
        <div
          id="desktop-search-bar"
          className="hidden border-t border-[#EFEAED] bg-[#FAF7F8] px-8 py-3 lg:block"
        >
          <div className="mx-auto flex max-w-[1200px] items-center gap-3">
            <Search className="h-4 w-4 text-[#7D7477]" aria-hidden="true" />
            <input
              ref={desktopInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                const el = document.getElementById('collections');
                if (el && e.target.value.length === 1) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setDesktopSearchOpen(false);
                }
              }}
              placeholder="Search abayas, jalabs, hijabs, khimars..."
              aria-label="Search modest wear catalog"
              className="flex-1 bg-transparent text-sm text-[#1E1E1E] placeholder:text-[#8B8285] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#7D7477] hover:text-[#1E1E1E] cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setDesktopSearchOpen(false)}
              aria-label="Close search bar"
              className="rounded-full p-1 text-[#7D7477] hover:text-[#1E1E1E] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Tablet & Mobile Navigation Drawer (Includes WhatsApp CTA) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile category navigation"
          className="border-t border-[#EFEAED] bg-white px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5E6E4] text-[#7B3D4A]'
                      : 'text-[#1E1E1E] hover:bg-[#FAF7F8]'
                  }`}
                >
                  <span>{category}</span>
                  {isActive && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7B3D4A]">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 border-t border-[#EFEAED] pt-4">
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#A85D6D] px-5 text-sm font-medium text-white transition-colors hover:bg-[#934D5C]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
