import type { MerchItem } from "@/data/merch";

export function MerchArtwork({ item, className }: { item: MerchItem; className?: string }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={`${item.title} — ${item.subtitle}`}
        loading="lazy"
        className={className}
      />
    );
  }

  if (item.svgVariant === "mug") {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-paper-2 p-6 ${className ?? ""}`}>
        <svg viewBox="0 0 320 240" className="h-full w-full max-w-[280px]" role="img" aria-label={item.title}>
          <rect x="10" y="10" width="300" height="220" rx="14" fill="#fbf7e8" stroke="#15181e" strokeWidth="4" />
          {/* Mug handle */}
          <path d="M220 82 C258 82 258 158 220 158" fill="none" stroke="#15181e" strokeWidth="14" strokeLinecap="round" />
          <path d="M220 82 C258 82 258 158 220 158" fill="none" stroke="#fbf7e8" strokeWidth="6" strokeLinecap="round" />
          {/* Mug body */}
          <rect x="74" y="64" width="146" height="122" rx="8" fill="#15181e" />
          <rect x="70" y="60" width="146" height="122" rx="8" fill="#fbf7e8" stroke="#15181e" strokeWidth="4" />
          {/* Coffee liquid rim */}
          <ellipse cx="143" cy="64" rx="68" ry="8" fill="#4b2e1e" stroke="#15181e" strokeWidth="3" />
          {/* Label */}
          <rect x="86" y="88" width="114" height="62" rx="4" fill="#f0c742" stroke="#15181e" strokeWidth="2.5" />
          <text x="143" y="109" textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="13" fill="#15181e">
            COFFEE, MILK
          </text>
          <text x="143" y="125" textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="13" fill="#15181e">
            &amp; ORANGE JUICE
          </text>
          <text x="143" y="142" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="7.5" fill="#15181e">
            FOOD, NOT SPEED · CH. 4
          </text>
          {/* Steam lines */}
          <path d="M120 44 Q114 32 122 22" fill="none" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
          <path d="M144 42 Q138 30 146 20" fill="none" stroke="#15181e" strokeWidth="3" strokeLinecap="round" />
          <path d="M168 44 Q162 32 170 22" fill="none" stroke="#f0c742" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`flex h-full w-full items-center justify-center bg-paper-2 p-6 ${className ?? ""}`}>
      <svg viewBox="0 0 320 240" className="h-full w-full max-w-[280px]" role="img" aria-label={item.title}>
        <rect x="10" y="10" width="300" height="220" rx="14" fill="#15181e" stroke="#15181e" strokeWidth="4" />
        {/* Shirt silhouette */}
        <path
          d="M110 42 L138 36 Q160 52 182 36 L210 42 L254 78 L234 108 L210 92 L210 202 L110 202 L110 92 L86 108 L66 78 Z"
          fill="#fbf7e8"
          stroke="#f0c742"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="128" y="88" width="64" height="58" rx="3" fill="#f0c742" stroke="#15181e" strokeWidth="2" />
        <text x="160" y="108" textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="11" fill="#15181e">
          ENERGY
        </text>
        <text x="160" y="121" textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="10" fill="#15181e">
          CREATES
        </text>
        <text x="160" y="135" textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="10" fill="#e63946">
          STRUCTURE
        </text>
        <text x="160" y="168" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="7.5" fill="#15181e">
          CH. 2 · 37°C / 85 BPM
        </text>
      </svg>
    </div>
  );
}
