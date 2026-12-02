export default function ScarfTrioArtwork() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#ECEAE7] p-6">
      <svg
        viewBox="0 0 320 320"
        className="h-full w-full max-h-[260px] max-w-[260px]"
        role="img"
        aria-label="Signature chiffon scarf trio in Dusty Rose, Warm Sand, and Charcoal Black"
      >
        <defs>
          <linearGradient id="roseFold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C98A97" />
            <stop offset="100%" stopColor="#A96473" />
          </linearGradient>
          <linearGradient id="sandFold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFD3C8" />
            <stop offset="100%" stopColor="#C6B5A7" />
          </linearGradient>
          <linearGradient id="charcoalFold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B3839" />
            <stop offset="100%" stopColor="#1F1D1E" />
          </linearGradient>
          <filter id="softDrop" x="-10%" y="-10%" width="125%" height="125%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E1E1E" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* Subtle travertine surface circle */}
        <circle cx="160" cy="162" r="118" fill="#E3DFDA" />

        {/* Charcoal Chiffon Fold */}
        <g filter="url(#softDrop)">
          <rect
            x="48"
            y="84"
            width="106"
            height="158"
            rx="14"
            transform="rotate(-8 101 163)"
            fill="url(#charcoalFold)"
          />
          <path
            d="M66 96 Q86 155 72 228"
            stroke="#524D4F"
            strokeWidth="2"
            fill="none"
            opacity="0.55"
          />
        </g>

        {/* Warm Sand Chiffon Fold */}
        <g filter="url(#softDrop)">
          <rect
            x="107"
            y="74"
            width="106"
            height="164"
            rx="14"
            fill="url(#sandFold)"
          />
          <path
            d="M134 86 Q146 154 136 226"
            stroke="#AE9B8B"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />
        </g>

        {/* Dusty Rose Chiffon Fold */}
        <g filter="url(#softDrop)">
          <rect
            x="164"
            y="86"
            width="106"
            height="158"
            rx="14"
            transform="rotate(8 217 165)"
            fill="url(#roseFold)"
          />
          <path
            d="M214 96 Q204 160 218 228"
            stroke="#DFB1BB"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />
        </g>

        {/* Gold Magnetic Scarf Pins */}
        <g filter="url(#softDrop)">
          <circle cx="146" cy="212" r="9" fill="#C9A86A" />
          <circle cx="146" cy="212" r="4" fill="#F2E2BF" />
          <circle cx="174" cy="218" r="9" fill="#C9A86A" />
          <circle cx="174" cy="218" r="4" fill="#F2E2BF" />
        </g>
      </svg>
    </div>
  );
}
