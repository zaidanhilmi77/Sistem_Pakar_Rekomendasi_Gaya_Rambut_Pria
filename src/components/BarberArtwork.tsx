/**
 * Ilustrasi vektor monokrom bergaya engraving klasik barbershop
 * dengan lingkaran latar terpusat presisi agar ikon pas di tengah.
 */

export function HeroBarbershopCrest() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-28 sm:w-36 lg:w-40 h-auto mx-auto text-[#E9ECEF]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Crossed vintage straight razors */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 98 L82 54 L90 61 L30 105 Z" fill="#04061B" />
        <path d="M90 54 L148 16 L156 26 L98 63 Z" fill="#8338EC" opacity="0.25" />
        <path d="M90 54 L148 16 L156 26 L98 63 Z" />

        <path d="M158 98 L98 54 L90 61 L150 105 Z" fill="#04061B" />
        <path d="M90 54 L32 16 L24 26 L82 63 Z" fill="#8338EC" opacity="0.25" />
        <path d="M90 54 L32 16 L24 26 L82 63 Z" />
      </g>

      {/* Center barber shield emblem */}
      <path
        d="M90 14 L118 26 V58 C118 76 105 90 90 98 C75 90 62 76 62 58 V26 Z"
        fill="#04061B"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M90 21 L111 30 V57 C111 71 101 82 90 89 C79 82 69 71 69 57 V30 Z"
        stroke="#8338EC"
        strokeWidth="1.3"
        strokeDasharray="2.5 2.5"
        opacity="0.95"
      />

      {/* Minimalist scissors inside shield */}
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="79" y1="68" x2="100" y2="34" />
        <line x1="101" y1="68" x2="80" y2="34" />
        <circle cx="77" cy="72" r="5.5" fill="#04061B" />
        <circle cx="103" cy="72" r="5.5" fill="#04061B" />
        <circle cx="90" cy="51" r="2.3" fill="#FF7100" stroke="#FF7100" />
      </g>

      {/* Burnt Orange accent rule */}
      <path d="M78 8 H102" stroke="#FF7100" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="90" cy="109" r="2.9" fill="#FF7100" />
      <path d="M68 109 H82 M98 109 H112" stroke="#8338EC" strokeWidth="1.4" opacity="0.9" />
    </svg>
  );
}

export function FeatureBarberShearsIcon() {
  return (
    <div className="w-24 h-24 rounded-full bg-[#E9ECEF] dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#8338EC]/45 group-hover:border-[#FF7100] mx-auto flex items-center justify-center transition-colors">
      <svg
        viewBox="0 0 120 120"
        className="w-14 h-14 text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="rotate(-35 60 60)">
          <rect
            x="48"
            y="18"
            width="24"
            height="84"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.8"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <line x1="58" y1="18" x2="58" y2="102" stroke="currentColor" strokeWidth="2.4" />
          {[28, 36, 44, 52, 60, 68, 76, 84, 92].map((y) => (
            <line key={y} x1="48" y1={y} x2="58" y2={y} stroke="currentColor" strokeWidth="2" />
          ))}
        </g>

        <g transform="rotate(30 60 60)" stroke="currentColor" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 20 L62 66 L54 78" fill="currentColor" fillOpacity="0.08" />
          <path d="M64 20 L58 66 L66 78" fill="currentColor" fillOpacity="0.08" />
          <circle cx="49" cy="86" r="9.5" className="fill-[#E9ECEF] dark:fill-[#0D1230]" />
          <circle cx="49" cy="86" r="5" strokeWidth="1.8" />
          <circle cx="71" cy="86" r="9.5" className="fill-[#E9ECEF] dark:fill-[#0D1230]" />
          <circle cx="71" cy="86" r="5" strokeWidth="1.8" />
          <circle cx="60" cy="54" r="3" fill="#FF7100" stroke="#FF7100" />
        </g>
      </svg>
    </div>
  );
}

export function FeatureBarberChairIcon() {
  return (
    <div className="w-24 h-24 rounded-full bg-[#E9ECEF] dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#8338EC]/45 group-hover:border-[#8338EC] mx-auto flex items-center justify-center transition-colors">
      <svg
        viewBox="0 0 120 120"
        className="w-14 h-14 text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#8338EC] dark:group-hover:text-[#B589FF] transition-colors"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="translate(0, 2)" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="46" y="14" width="28" height="12" rx="4" fill="currentColor" fillOpacity="0.14" />
          <line x1="53" y1="26" x2="53" y2="33" />
          <line x1="67" y1="26" x2="67" y2="33" />

          <path d="M38 33 H82 C85 33 87 36 87 40 V63 H33 V40 C33 36 35 33 38 33 Z" fill="currentColor" fillOpacity="0.06" />
          <path d="M40 39 H80 V57 H40 Z" fill="currentColor" fillOpacity="0.12" strokeWidth="1.6" />
          <line x1="53" y1="39" x2="53" y2="57" strokeWidth="1.5" opacity="0.7" />
          <line x1="67" y1="39" x2="67" y2="57" strokeWidth="1.5" opacity="0.7" />

          <path d="M27 55 H37 V67 H27 Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M83 55 H93 V67 H83 Z" fill="currentColor" fillOpacity="0.1" />

          <rect x="30" y="63" width="60" height="10" rx="3" fill="currentColor" fillOpacity="0.18" />

          <path d="M39 73 L35 87 H85 L81 73" strokeWidth="2.4" />
          <rect x="41" y="85" width="38" height="6" rx="1.5" fill="currentColor" fillOpacity="0.1" />

          <rect x="55" y="73" width="10" height="22" fill="currentColor" fillOpacity="0.2" />
          <path d="M35 102 C35 96 46 93 60 93 C74 93 85 96 85 102 Z" fill="currentColor" fillOpacity="0.16" />
          <line x1="30" y1="102" x2="90" y2="102" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

export function FeatureStraightRazorIcon() {
  return (
    <div className="w-24 h-24 rounded-full bg-[#E9ECEF] dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#8338EC]/45 group-hover:border-[#FF7100] mx-auto flex items-center justify-center transition-colors">
      <svg
        viewBox="0 0 120 120"
        className="w-14 h-14 text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="translate(2, 0)" stroke="currentColor" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M24 26 C30 19 37 21 46 30 L83 63 L74 73 L32 38 C25 32 21 29 24 26 Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <line x1="33" y1="31" x2="74" y2="65" strokeWidth="1.5" opacity="0.65" />

          <path d="M75 67 C82 61 90 60 95 65 C98 69 97 75 91 77 L81 75 Z" className="fill-[#E9ECEF] dark:fill-[#0D1230]" />

          <path
            d="M79 71 L26 96 C21 98 18 93 22 88 L70 65 Z"
            className="fill-[#E9ECEF] dark:fill-[#0D1230]"
          />
          <path d="M34 88 L66 72 M40 90 L63 78" strokeWidth="1.4" opacity="0.55" />

          <circle cx="78" cy="69" r="3.4" fill="#FF7100" stroke="#FF7100" />
        </g>
      </svg>
    </div>
  );
}
