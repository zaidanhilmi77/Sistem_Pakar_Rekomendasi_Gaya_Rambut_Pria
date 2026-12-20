import { useEffect, useRef } from 'react';

/**
 * Latar belakang berpola geometris barbershop klasik dengan efek paralaks multi-lapis.
 * Menggunakan requestAnimationFrame + transform translate3d (compositor-only) agar halus
 * dan mematuhi preferensi prefers-reduced-motion.
 */
export function ParallaxBackdrop() {
  const layerPatternRef = useRef<HTMLDivElement>(null);
  const layerDiamondRef = useRef<HTMLDivElement>(null);
  const layerArcRightRef = useRef<HTMLDivElement>(null);
  const layerArcLeftRef = useRef<HTMLDivElement>(null);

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
      if (layerDiamondRef.current) {
        layerDiamondRef.current.style.transform = `translate3d(0, ${(y * 0.28).toFixed(1)}px, 0)`;
      }
      if (layerArcRightRef.current) {
        layerArcRightRef.current.style.transform = `translate3d(0, ${(-y * 0.12).toFixed(1)}px, 0) rotate(${(y * 0.015).toFixed(2)}deg)`;
      }
      if (layerArcLeftRef.current) {
        layerArcLeftRef.current.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0) rotate(${(-y * 0.012).toFixed(2)}deg)`;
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
      {/* Ambient studio radial washes for tonal depth (no flat canvas) */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_85%_8%,rgba(27,77,62,0.11),transparent_70%),radial-gradient(ellipse_60%_50%_at_10%_88%,rgba(154,107,47,0.10),transparent_68%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_85%_8%,rgba(63,163,130,0.12),transparent_70%),radial-gradient(ellipse_60%_50%_at_10%_88%,rgba(212,163,89,0.09),transparent_68%)]"
      />

      {/* Layer 1: Slow parallax — classic diagonal barbershop herringbone / pinstripe weave */}
      <div
        ref={layerPatternRef}
        className="absolute -inset-x-8 -top-[35%] -bottom-[35%] will-change-transform opacity-[0.42] dark:opacity-[0.34]"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="barber-herringbone-tile"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              {/* Subtle architectural diamond lattice inspired by classic barbershop floor tiles */}
              <path
                d="M0 24 L24 0 L48 24 L24 48 Z"
                fill="none"
                className="stroke-[#8C806B]/22 dark:stroke-[#A89E8B]/18"
                strokeWidth="0.9"
              />
              {/* Fine diagonal barber-pole inspired hairline */}
              <path
                d="M-12 12 L12 -12 M36 60 L60 36"
                fill="none"
                className="stroke-[#1B4D3E]/16 dark:stroke-[#52BD99]/16"
                strokeWidth="0.7"
              />
              {/* Tiny brass dot intersection */}
              <circle
                cx="24"
                cy="24"
                r="1.1"
                className="fill-[#9A6B2F]/28 dark:fill-[#D4A359]/24"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#barber-herringbone-tile)" />
        </svg>
      </div>

      {/* Layer 2: Faster parallax — sparse geometric chevron / crosshair motifs */}
      <div
        ref={layerDiamondRef}
        className="absolute -inset-x-8 -top-[45%] -bottom-[45%] will-change-transform opacity-[0.55] dark:opacity-[0.45]"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="barber-accent-grid"
              width="192"
              height="192"
              patternUnits="userSpaceOnUse"
            >
              {/* Crisp hairline crosshairs */}
              <path
                d="M96 86 V106 M86 96 H106"
                fill="none"
                className="stroke-[#9A6B2F]/32 dark:stroke-[#D4A359]/26"
                strokeWidth="1"
              />
              {/* Subtle double diamond emblem */}
              <path
                d="M96 76 L116 96 L96 116 L76 96 Z"
                fill="none"
                className="stroke-[#1B4D3E]/14 dark:stroke-[#52BD99]/15"
                strokeWidth="0.85"
                strokeDasharray="3 4"
              />
              {/* Corner dot ticks */}
              <circle
                cx="0"
                cy="0"
                r="1.8"
                className="fill-[#1B4D3E]/20 dark:fill-[#52BD99]/18"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#barber-accent-grid)" />
        </svg>
      </div>

      {/* Layer 3: Edge geometric brass/pine compass rings drifting with parallax */}
      <div
        ref={layerArcRightRef}
        className="absolute -top-40 -right-44 w-[520px] h-[520px] will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            className="stroke-[#1B4D3E]/14 dark:stroke-[#52BD99]/14"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="145"
            fill="none"
            className="stroke-[#9A6B2F]/18 dark:stroke-[#D4A359]/16"
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
          <circle
            cx="200"
            cy="200"
            r="108"
            fill="none"
            className="stroke-[#1B4D3E]/10 dark:stroke-[#52BD99]/10"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      <div
        ref={layerArcLeftRef}
        className="absolute top-[52vh] -left-52 w-[480px] h-[480px] will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="200"
            cy="200"
            r="172"
            fill="none"
            className="stroke-[#9A6B2F]/15 dark:stroke-[#D4A359]/14"
            strokeWidth="0.95"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="128"
            fill="none"
            className="stroke-[#1B4D3E]/12 dark:stroke-[#52BD99]/12"
            strokeWidth="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
