/**
 * Ilustrasi vektor monokrom bergaya engraving klasik barbershop
 * yang terinspirasi dari estetika poster barbershop hitam-putih.
 */

export function HeroBarbershopCrest() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-32 sm:w-40 h-auto mx-auto text-white"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Crossed vintage straight razors */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Left-to-right razor handle */}
        <path d="M22 98 L82 54 L90 61 L30 105 Z" fill="#080808" />
        {/* Left-to-right razor blade */}
        <path d="M90 54 L148 16 L156 26 L98 63 Z" fill="currentColor" opacity="0.14" />
        <path d="M90 54 L148 16 L156 26 L98 63 Z" />

        {/* Right-to-left razor handle */}
        <path d="M158 98 L98 54 L90 61 L150 105 Z" fill="#080808" />
        {/* Right-to-left razor blade */}
        <path d="M90 54 L32 16 L24 26 L82 63 Z" fill="currentColor" opacity="0.14" />
        <path d="M90 54 L32 16 L24 26 L82 63 Z" />
      </g>

      {/* Center barber shield emblem */}
      <path
        d="M90 14 L118 26 V58 C118 76 105 90 90 98 C75 90 62 76 62 58 V26 Z"
        fill="#080808"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M90 21 L111 30 V57 C111 71 101 82 90 89 C79 82 69 71 69 57 V30 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
        opacity="0.7"
      />

      {/* Minimalist scissors inside shield */}
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="79" y1="68" x2="100" y2="34" />
        <line x1="101" y1="68" x2="80" y2="34" />
        <circle cx="77" cy="72" r="5.5" fill="#080808" />
        <circle cx="103" cy="72" r="5.5" fill="#080808" />
        <circle cx="90" cy="51" r="2" fill="currentColor" />
      </g>

      {/* Crisp barber pole accent dots top/bottom */}
      <path d="M78 8 H102" stroke="#C81E1E" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="90" cy="109" r="2.6" fill="currentColor" />
      <path d="M68 109 H82 M98 109 H112" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
    </svg>
  );
}

export function FeatureBarberShearsIcon() {
  return (
    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
      <div
        className="w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-800/80 absolute translate-x-2 -translate-y-1"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 120 120"
        className="relative w-24 h-24 text-[#0A0A0A] dark:text-[#F5F5F5]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Crossed classic barber comb */}
        <g transform="rotate(-35 60 60)">
          <rect x="46" y="16" width="24" height="88" rx="4" stroke="currentColor" strokeWidth="2.4" fill="currentColor" fillOpacity="0.06" />
          <line x1="56" y1="16" x2="56" y2="104" stroke="currentColor" strokeWidth="2" />
          {[26, 33, 40, 47, 54, 61, 68, 75, 82, 89, 96].map((y) => (
            <line key={y} x1="46" y1={y} x2="56" y2={y} stroke="currentColor" strokeWidth="1.8" />
          ))}
        </g>

        {/* Precision shears */}
        <g transform="rotate(30 60 60)" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 18 L62 66 L54 78" fill="white" className="dark:fill-[#0D0D0D]" />
          <path d="M64 18 L58 66 L66 78" fill="white" className="dark:fill-[#0D0D0D]" />
          <circle cx="49" cy="86" r="10" fill="white" className="dark:fill-[#0D0D0D]" />
          <circle cx="49" cy="86" r="5.5" strokeWidth="1.6" />
          <circle cx="71" cy="86" r="10" fill="white" className="dark:fill-[#0D0D0D]" />
          <circle cx="71" cy="86" r="5.5" strokeWidth="1.6" />
          <path d="M79 92 L86 98" strokeWidth="2.4" />
          <circle cx="60" cy="54" r="3" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}

export function FeatureBarberChairIcon() {
  return (
    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
      <div
        className="w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-800/80 absolute -translate-x-1 -translate-y-1"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 120 120"
        className="relative w-24 h-24 text-[#0A0A0A] dark:text-[#F5F5F5]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          {/* Headrest */}
          <rect x="46" y="14" width="28" height="12" rx="4" fill="currentColor" fillOpacity="0.12" />
          <line x1="53" y1="26" x2="53" y2="33" />
          <line x1="67" y1="26" x2="67" y2="33" />

          {/* Backrest with vintage tufting lines */}
          <path d="M38 33 H82 C85 33 87 36 87 40 V64 H33 V40 C33 36 35 33 38 33 Z" fill="white" className="dark:fill-[#0D0D0D]" />
          <path d="M40 39 H80 V58 H40 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="1.4" />
          <line x1="53" y1="39" x2="53" y2="58" strokeWidth="1.2" opacity="0.7" />
          <line x1="67" y1="39" x2="67" y2="58" strokeWidth="1.2" opacity="0.7" />

          {/* Armrests */}
          <path d="M27 56 H37 V68 H27 Z" fill="white" className="dark:fill-[#0D0D0D]" />
          <path d="M83 56 H93 V68 H83 Z" fill="white" className="dark:fill-[#0D0D0D]" />

          {/* Seat cushion */}
          <rect x="30" y="64" width="60" height="11" rx="3" fill="currentColor" fillOpacity="0.18" />

          {/* Footrest frame */}
          <path d="M38 75 L34 90 H86 L82 75" strokeWidth="2.1" />
          <rect x="40" y="88" width="40" height="6" rx="1.5" fill="white" className="dark:fill-[#0D0D0D]" />

          {/* Hydraulic pedestal & wide round base */}
          <rect x="55" y="75" width="10" height="23" fill="currentColor" fillOpacity="0.2" />
          <path d="M33 106 C33 99 45 96 60 96 C75 96 87 99 87 106 Z" fill="currentColor" fillOpacity="0.15" />
          <line x1="28" y1="106" x2="92" y2="106" strokeWidth="2.6" />
          {/* Pump lever */}
          <path d="M65 89 L84 85" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export function FeatureStraightRazorIcon() {
  return (
    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
      <div
        className="w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-800/80 absolute translate-x-1 translate-y-1"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 120 120"
        className="relative w-24 h-24 text-[#0A0A0A] dark:text-[#F5F5F5]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Open straight razor top blade */}
          <path
            d="M22 25 C28 18 35 20 44 29 L82 64 L73 74 L30 37 C23 31 19 28 22 25 Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          {/* Razor bevel line */}
          <line x1="31" y1="30" x2="73" y2="66" strokeWidth="1.2" opacity="0.65" />

          {/* Pivot tang */}
          <path d="M74 68 C81 62 90 61 95 66 C99 70 97 76 92 78 L80 76 Z" fill="white" className="dark:fill-[#0D0D0D]" />

          {/* Curved handle folded open */}
          <path
            d="M78 72 L24 98 C19 100 16 95 20 90 L69 66 Z"
            fill="white"
            className="dark:fill-[#0D0D0D]"
          />
          {/* Woodgrain hatching inside handle */}
          <path d="M32 90 L65 73 M38 92 L62 79" strokeWidth="1.1" opacity="0.55" />

          {/* Pivot pin */}
          <circle cx="77" cy="70" r="3" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustrasi Barber Pole klasik dengan silang sisir, gunting, dan pisau cukur
 * sebagai satu-satunya aksen merah-biru-putih seperti pada foto referensi.
 */
export function BarberPoleComposition() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center">
      <svg
        viewBox="0 0 420 420"
        className="w-full h-full drop-shadow-[0_24px_32px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ilustrasi tiang barber pole klasik disilangkan dengan sisir, gunting, dan pisau cukur"
      >
        <defs>
          <clipPath id="barber-pole-glass">
            <rect x="172" y="88" width="76" height="238" rx="4" />
          </clipPath>
          <linearGradient id="chrome-cap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6B7280" />
            <stop offset="28%" stopColor="#F3F4F6" />
            <stop offset="55%" stopColor="#9CA3AF" />
            <stop offset="82%" stopColor="#E5E7EB" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          <linearGradient id="glass-gloss" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="82%" stopColor="#000000" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="wood-comb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A66D4F" />
            <stop offset="50%" stopColor="#7C4D35" />
            <stop offset="100%" stopColor="#4F2F20" />
          </linearGradient>
          <linearGradient id="steel-blade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F9FAFB" />
            <stop offset="48%" stopColor="#9CA3AF" />
            <stop offset="100%" stopColor="#4B5563" />
          </linearGradient>
        </defs>

        {/* Crossed straight razors (bottom black handles) */}
        <g transform="rotate(-48 210 218)">
          <path d="M52 204 H196 L206 218 L194 232 H52 C42 232 38 225 38 218 C38 211 42 204 52 204 Z" fill="#171717" />
          <path d="M196 208 H344 C350 208 352 214 350 220 L342 232 H196 Z" fill="url(#steel-blade)" stroke="#374151" strokeWidth="1" />
        </g>
        <g transform="rotate(48 210 218)">
          <path d="M76 204 H224 L232 218 L224 232 H76 C70 232 66 226 66 218 C66 210 70 204 76 204 Z" fill="url(#steel-blade)" stroke="#374151" strokeWidth="1" />
          <path d="M224 204 H368 C378 204 382 211 382 218 C382 225 378 232 368 232 H224 Z" fill="#171717" />
        </g>

        {/* Crossed horizontal vintage shears */}
        <g transform="rotate(14 210 210)">
          <rect x="64" y="205" width="292" height="10" rx="5" fill="url(#steel-blade)" stroke="#4B5563" strokeWidth="0.9" />
          <circle cx="56" cy="210" r="17" stroke="#6B7280" strokeWidth="6" fill="none" />
        </g>
        <g transform="rotate(-14 210 210)">
          <rect x="64" y="205" width="292" height="10" rx="5" fill="url(#steel-blade)" stroke="#4B5563" strokeWidth="0.9" />
          <circle cx="364" cy="210" r="17" stroke="#6B7280" strokeWidth="6" fill="none" />
        </g>

        {/* Crossed wooden combs */}
        <g transform="rotate(-38 210 206)">
          <rect x="176" y="34" width="46" height="340" rx="6" fill="url(#wood-comb)" />
          <rect x="176" y="34" width="16" height="340" rx="4" fill="#5A3624" opacity="0.55" />
          {Array.from({ length: 28 }, (_, i) => 46 + i * 11.4).map((y) => (
            <line key={`lc-${y}`} x1="194" y1={y} x2="222" y2={y} stroke="#FFFFFF" strokeWidth="2.8" className="dark:stroke-[#141414]" />
          ))}
        </g>
        <g transform="rotate(38 210 206)">
          <rect x="198" y="34" width="46" height="340" rx="6" fill="url(#wood-comb)" />
          <rect x="228" y="34" width="16" height="340" rx="4" fill="#5A3624" opacity="0.55" />
          {Array.from({ length: 28 }, (_, i) => 46 + i * 11.4).map((y) => (
            <line key={`rc-${y}`} x1="198" y1={y} x2="226" y2={y} stroke="#FFFFFF" strokeWidth="2.8" className="dark:stroke-[#141414]" />
          ))}
        </g>

        {/* Classic barber pole glass cylinder */}
        <rect x="172" y="88" width="76" height="238" fill="#F8FAFC" />
        <g clipPath="url(#barber-pole-glass)">
          {[-80, -20, 40, 100, 160, 220, 280, 340].map((y, idx) => (
            <path
              key={y}
              d={`M150 ${y} L270 ${y - 68} L270 ${y - 42} L150 ${y + 26} Z`}
              fill={idx % 2 === 0 ? '#DC2626' : '#1D4ED8'}
            />
          ))}
        </g>
        {/* Cylindrical glass reflection */}
        <rect x="172" y="88" width="76" height="238" fill="url(#glass-gloss)" />
        <rect x="172" y="88" width="76" height="238" stroke="#6B7280" strokeWidth="1" opacity="0.5" />

        {/* Top chrome cap & dome */}
        <path d="M174 84 C174 52 189 44 210 44 C231 44 246 52 246 84 Z" fill="url(#chrome-cap)" />
        <rect x="160" y="76" width="100" height="14" rx="7" fill="url(#chrome-cap)" />
        <rect x="166" y="88" width="88" height="8" rx="3" fill="url(#chrome-cap)" />

        {/* Bottom chrome cap & finial */}
        <rect x="166" y="320" width="88" height="8" rx="3" fill="url(#chrome-cap)" />
        <rect x="160" y="326" width="100" height="14" rx="7" fill="url(#chrome-cap)" />
        <path d="M174 338 C174 366 190 374 210 374 C230 374 246 366 246 338 Z" fill="url(#chrome-cap)" />
      </svg>
    </div>
  );
}
