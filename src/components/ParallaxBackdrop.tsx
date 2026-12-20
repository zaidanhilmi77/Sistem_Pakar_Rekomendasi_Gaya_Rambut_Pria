import { useEffect, useRef } from 'react';

/**
 * Latar belakang berpola geometris simpel dengan efek paralaks ringan:
 * - Mode terang (latar putih): warna coklat hangat (#8B5E3C / #A0714F)
 * - Mode gelap (latar obsidian): warna abu-abu halus (#9CA3AF / #737373)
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
              {/* Clean simple diamond lattice: warm brown in light mode, subtle gray in dark mode */}
              <path
                d="M28 0 L56 28 L28 56 L0 28 Z"
                fill="none"
                className="stroke-[#8B5E3C]/[0.16] dark:stroke-neutral-400/[0.14]"
                strokeWidth="0.9"
              />
              {/* Tiny centered dot */}
              <circle
                cx="28"
                cy="28"
                r="1.4"
                className="fill-[#8B5E3C]/[0.24] dark:fill-neutral-400/[0.22]"
              />
              {/* Subtle corner cross tick */}
              <path
                d="M0 0 L4 4 M56 0 L52 4 M0 56 L4 52 M56 56 L52 52"
                fill="none"
                className="stroke-[#A0714F]/[0.18] dark:stroke-neutral-500/[0.18]"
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
