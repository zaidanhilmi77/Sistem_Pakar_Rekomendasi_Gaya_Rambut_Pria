import { useEffect, useRef } from 'react';

/**
 * Latar belakang berpola geometris monokrom barbershop dengan efek paralaks multi-lapis.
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
        layerDiamondRef.current.style.transform = `translate3d(0, ${(y * 0.26).toFixed(1)}px, 0)`;
      }
      if (layerArcRightRef.current) {
        layerArcRightRef.current.style.transform = `translate3d(0, ${(-y * 0.12).toFixed(1)}px, 0) rotate(${(y * 0.015).toFixed(2)}deg)`;
      }
      if (layerArcLeftRef.current) {
        layerArcLeftRef.current.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0) rotate(${(-y * 0.012).toFixed(2)}deg)`;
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
      {/* Layer 1: Slow parallax — classic architectural monochrome checkerboard/diamond floor lines */}
      <div
        ref={layerPatternRef}
        className="absolute -inset-x-8 -top-[35%] -bottom-[35%] will-change-transform opacity-[0.42] dark:opacity-[0.30]"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="barber-mono-diamond"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 24 L24 0 L48 24 L24 48 Z"
                fill="none"
                className="stroke-neutral-300/60 dark:stroke-neutral-700/45"
                strokeWidth="0.85"
              />
              <path
                d="M-12 12 L12 -12 M36 60 L60 36"
                fill="none"
                className="stroke-neutral-400/30 dark:stroke-neutral-600/35"
                strokeWidth="0.7"
              />
              <circle
                cx="24"
                cy="24"
                r="1"
                className="fill-neutral-400/50 dark:fill-neutral-600/55"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#barber-mono-diamond)" />
        </svg>
      </div>

      {/* Layer 2: Faster parallax — subtle crosshair ticks */}
      <div
        ref={layerDiamondRef}
        className="absolute -inset-x-8 -top-[45%] -bottom-[45%] will-change-transform opacity-[0.5] dark:opacity-[0.4]"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="barber-mono-crosshair"
              width="192"
              height="192"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M96 86 V106 M86 96 H106"
                fill="none"
                className="stroke-neutral-400/45 dark:stroke-neutral-600/45"
                strokeWidth="0.95"
              />
              <path
                d="M96 76 L116 96 L96 116 L76 96 Z"
                fill="none"
                className="stroke-neutral-400/25 dark:stroke-neutral-600/30"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#barber-mono-crosshair)" />
        </svg>
      </div>

      {/* Layer 3: Subtle monochrome compass rings drifting at edges */}
      <div
        ref={layerArcRightRef}
        className="absolute -top-40 -right-44 w-[500px] h-[500px] will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            className="stroke-neutral-400/20 dark:stroke-neutral-700/35"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            className="stroke-neutral-400/18 dark:stroke-neutral-700/30"
            strokeWidth="0.85"
            strokeDasharray="6 10"
          />
        </svg>
      </div>

      <div
        ref={layerArcLeftRef}
        className="absolute top-[52vh] -left-52 w-[460px] h-[460px] will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="200"
            cy="200"
            r="172"
            fill="none"
            className="stroke-neutral-400/18 dark:stroke-neutral-700/30"
            strokeWidth="0.9"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="128"
            fill="none"
            className="stroke-neutral-400/15 dark:stroke-neutral-700/25"
            strokeWidth="0.8"
          />
        </svg>
      </div>
    </div>
  );
}
