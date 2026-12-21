import { useEffect, useRef } from 'react';

/**
 * Latar belakang berpola geometris simpel dengan efek paralaks ringan
 * memadukan palet Volcanic Ash + Burnt Orange (#FF7100) & Midnight Ink (#04061B).
 */
export function ParallaxBackdrop() {
  const layerPatternRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateParallax = () => {
      const y = window.scrollY || 0;
      if (layerPatternRef.current) {
        layerPatternRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div
        ref={layerPatternRef}
        className="absolute -inset-x-8 -top-[35%] -bottom-[35%] will-change-transform"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="barber-simple-pattern"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              {/* Clean simple diamond lattice blending Violet + Burnt Orange + Midnight Ink */}
              <path
                d="M28 0 L56 28 L28 56 L0 28 Z"
                fill="none"
                className="stroke-[#8338EC]/[0.14] dark:stroke-[#8338EC]/[0.24]"
                strokeWidth="0.9"
              />
              {/* Tiny centered Burnt Orange dot */}
              <circle
                cx="28"
                cy="28"
                r="1.45"
                className="fill-[#FF7100]/[0.30] dark:fill-[#FF7100]/[0.34]"
              />
              {/* Subtle Midnight Ink / Ash corner cross tick */}
              <path
                d="M0 0 L4 4 M56 0 L52 4 M0 56 L4 52 M56 56 L52 52"
                fill="none"
                className="stroke-[#04061B]/[0.14] dark:stroke-[#E9ECEF]/[0.13]"
                strokeWidth="0.85"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#barber-simple-pattern)" />
        </svg>
      </div>
    </div>
  );
}
