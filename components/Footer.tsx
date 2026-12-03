import { MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  CATEGORIES,
  CLIENT_PROOF,
  CategoryFilter,
  STORE_ADDRESS,
  STORE_HANDLE,
  STORE_NAME,
  WHATSAPP_DISPLAY,
  buildWhatsAppGeneralUrl,
} from '@/lib/catalog';

interface FooterProps {
  onSelectCategory: (category: CategoryFilter) => void;
}

export default function Footer({ onSelectCategory }: FooterProps) {
  const handleQuickLink = (category: CategoryFilter) => {
    onSelectCategory(category);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="store-info"
      className="mt-8 border-t border-[#ECE6E8] bg-[#FAF7F8]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Physical Store & Direct WhatsApp */}
          <div>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#1E1E1E]">
              Physical Store
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4E4649]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A85D6D]"
                  aria-hidden="true"
                />
                <span>{STORE_ADDRESS}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#A85D6D]"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E1E1E] underline decoration-[#D8C2C8] underline-offset-4 transition-colors hover:text-[#A85D6D]"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>

          {/* Social Proof */}
          <div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                className="h-6 w-6 shrink-0 text-[#1E1E1E]"
                aria-hidden="true"
              />
              <div>
                <p className="font-sans text-lg font-semibold tracking-[-0.01em] text-[#1E1E1E] lining-nums tabular-nums">
                  {CLIENT_PROOF}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4E4649]">
              Serving modest fashion shoppers across Ilorin and nationwide in
              Nigeria with breathable fabrics, neat tailoring, and responsive
              WhatsApp ordering.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#1E1E1E]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#4E4649]">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleQuickLink(category)}
                    className="transition-colors hover:text-[#A85D6D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85D6D]"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#EAE2E5] pt-6 text-xs text-[#6B6366] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_NAME} ({STORE_HANDLE}). Ilorin,
            Nigeria.
          </p>
          <a
            href={buildWhatsAppGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#934D5C] hover:underline"
          >
            Chat directly on WhatsApp ({WHATSAPP_DISPLAY})
          </a>
        </div>
      </div>
    </footer>
  );
}
