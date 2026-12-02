import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CLIENT_PROOF, STORE_ADDRESS } from '@/lib/catalog';

export default function HeroBanner() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="w-full max-w-none mx-0 px-0 rounded-none bg-[#F6DFDC]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch md:grid-cols-[176px_minmax(0,1fr)_176px] lg:grid-cols-[300px_minmax(0,1fr)_300px] xl:grid-cols-[340px_minmax(0,1fr)_340px]">
        {/* Tablet & Desktop Left Flanking Models — 100% Opaque, Seamless #F6DFDC Canvas */}
        <div className="relative hidden overflow-hidden md:block md:self-stretch md:min-h-[340px] lg:min-h-[450px]">
          <Image
            src="/images/hero-left-cutout.png"
            alt="Models wearing dusty-rose and classic black modest abayas"
            fill
            priority
            sizes="(max-width: 1023px) 176px, (max-width: 1279px) 300px, 340px"
            referrerPolicy="no-referrer"
            className="object-cover md:object-[24%_100%] md:translate-y-[3%] lg:object-left lg:translate-y-0"
          />
        </div>

        {/* Center Typography Column (Typography-Only Luxury Hero on Mobile) */}
        <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center px-6 py-16 text-center md:max-w-lg md:px-4 md:py-14 lg:max-w-md lg:px-6 lg:py-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A5B62] sm:text-xs">
            Khemees Collections · Ilorin, Nigeria
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-[#1E1E1E] text-balance md:text-[38px] lg:text-[54px]"
          >
            Modest Fashion for All
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#433A3C] sm:text-[15px]">
            Curated abayas, jalabs, hijabs, and khimars trusted by{' '}
            <strong className="font-semibold text-[#1E1E1E]">
              {CLIENT_PROOF}
            </strong>
            . Visit us at{' '}
            <span className="font-medium text-[#1E1E1E]">{STORE_ADDRESS}</span>.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3.5">
            <a
              href="#collections"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#A85D6D] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#934D5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
            >
              <span>Shop Collections</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#store-info"
              className="text-xs font-medium tracking-[0.04em] text-[#5C494E] underline decoration-[#CBB3B8] underline-offset-4 transition-colors hover:text-[#1E1E1E]"
            >
              Visit Shop 34, Taiwo Oke, Ilorin
            </a>
          </div>
        </div>

        {/* Tablet & Desktop Right Flanking Models — 100% Opaque, Seamless #F6DFDC Canvas */}
        <div className="relative hidden overflow-hidden md:block md:self-stretch md:min-h-[340px] lg:min-h-[450px]">
          <Image
            src="/images/hero-right-cutout.png"
            alt="Models wearing embroidered black kimono abayas"
            fill
            priority
            sizes="(max-width: 1023px) 176px, (max-width: 1279px) 300px, 340px"
            referrerPolicy="no-referrer"
            className="object-cover md:object-[85%_100%] md:translate-y-[3%] lg:object-right lg:translate-y-0"
          />
        </div>
      </div>
    </section>
  );
}
