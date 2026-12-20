import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Scissors } from 'lucide-react';
import { HAIRSTYLES, HERO_IMAGE } from '../data/hairstyles';
import { FUZZY_RULES } from '../lib/fuzzyEngine';
import { StyleCardVisual } from './StyleCardVisual';
import {
  BarberPoleComposition,
  FeatureBarberChairIcon,
  FeatureBarberShearsIcon,
  FeatureStraightRazorIcon,
  HeroBarbershopCrest,
} from './BarberArtwork';

interface HomeSectionProps {
  onStartForward: () => void;
  onOpenBackward: () => void;
  onOpenRules: () => void;
  onTestStyle: (styleId: string) => void;
}

const FEATURED_IDS = [
  'textured-crop',
  'taper-quiff',
  'side-part-classic',
  'curly-taper-top',
  'modern-mullet',
  'two-block-korean',
];

const HERO_LEFT_PHOTO = '/src/assets/images/real_french_crop.jpg';
const HERO_RIGHT_PHOTO = '/src/assets/images/real_quiff.jpg';

const STRIP_STYLES: Array<{
  id: string;
  label: string;
  styleClass: string;
  showIcon?: boolean;
}> = [
  { id: 'textured-crop', label: 'French Crop', styleClass: 'font-display font-black tracking-[0.06em] uppercase text-sm' },
  { id: 'taper-quiff', label: 'Taper Quiff', styleClass: 'font-sans font-bold tracking-[0.22em] uppercase text-xs' },
  { id: 'side-part-classic', label: 'Side Part', styleClass: 'font-display font-bold tracking-[0.08em] uppercase text-sm', showIcon: true },
  { id: 'curly-taper-top', label: 'Curly Taper', styleClass: 'font-display font-black tracking-[0.14em] uppercase text-xs' },
  { id: 'modern-mullet', label: 'Modern Mullet', styleClass: 'font-sans font-extrabold italic tracking-[0.02em] text-base' },
  { id: 'two-block-korean', label: 'Two Block', styleClass: 'font-mono font-medium tracking-[0.12em] uppercase text-xs' },
];

export function HomeSection({
  onStartForward,
  onOpenBackward,
  onOpenRules,
  onTestStyle,
}: HomeSectionProps) {
  const leftImgRef = useRef<HTMLImageElement>(null);
  const rightImgRef = useRef<HTMLImageElement>(null);
  const studioImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const y = window.scrollY || 0;
      if (leftImgRef.current) {
        const offset = Math.min(Math.max(y * 0.08, -18), 38);
        leftImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      }
      if (rightImgRef.current) {
        const offset = Math.min(Math.max(-y * 0.06, -34), 20);
        rightImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      }
      if (studioImgRef.current) {
        const rect = studioImgRef.current.parentElement?.getBoundingClientRect();
        if (rect) {
          const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
          const offset = Math.min(Math.max(-centerDelta * 0.05, -26), 26);
          studioImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
        }
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredStyles = FEATURED_IDS.map((id) => HAIRSTYLES.find((s) => s.id === id)).filter(
    (s): s is (typeof HAIRSTYLES)[number] => Boolean(s)
  );

  return (
    <div className="animate-editorial-in">
      {/* 1. Full-Bleed Jet-Black Poster Hero (Symmetrical 3-Column Blade Hub Composition) */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Portrait Frame */}
            <div className="lg:col-span-3 space-y-3 order-2 lg:order-1">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-300">
                Potongan Presisi
              </p>
              <div className="relative overflow-hidden bg-neutral-900 aspect-[3/4] max-h-[420px] w-full">
                <img
                  ref={leftImgRef}
                  src={HERO_LEFT_PHOTO}
                  alt="Barber sedang memangkas fade samping pada pelanggan pria"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_22%] will-change-transform scale-[1.08]"
                />
              </div>
            </div>

            {/* Center Crest + Headline + Signature Split Outline Button */}
            <div className="lg:col-span-6 text-center space-y-6 px-2 sm:px-6 order-1 lg:order-2">
              <HeroBarbershopCrest />

              <div className="space-y-3">
                <h1
                  className="font-display font-extrabold text-white tracking-[-0.02em] leading-[1.06] max-w-xl mx-auto"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  Rekomendasi Gaya Rambut Pria
                </h1>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-md mx-auto">
                  Sistem pakar pangkas rambut berbasis Fuzzy Mamdani, Forward, dan Backward
                  Chaining dari hasil wawancara praktisi barbershop.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                {/* Signature split-box outline button matching the reference */}
                <button
                  type="button"
                  onClick={onStartForward}
                  className="group inline-flex items-stretch border border-white/65 hover:border-white text-white text-xs font-semibold tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="px-6 py-3 flex items-center group-hover:bg-white group-hover:text-[#080808] transition-colors">
                    Mulai Forward
                  </span>
                  <span className="px-3.5 py-3 border-l border-white/65 group-hover:border-white group-hover:bg-white group-hover:text-[#080808] flex items-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBackward}
                  className="px-4 py-3 text-xs font-semibold tracking-[0.06em] text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Uji Backward
                </button>
              </div>
            </div>

            {/* Right Portrait Frame */}
            <div className="lg:col-span-3 space-y-3 order-3 lg:order-3">
              <div className="relative overflow-hidden bg-neutral-900 aspect-[3/4] max-h-[420px] w-full">
                <img
                  ref={rightImgRef}
                  src={HERO_RIGHT_PHOTO}
                  alt="Profil potongan rambut pria quiff modern dengan latar gelap studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_18%] will-change-transform scale-[1.08]"
                />
              </div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-300 text-right">
                Wawancara Praktisi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sharp 6-Cell Interactive Model Strip (matching the reference badge bar) */}
      <section
        aria-label="Akses cepat model rambut populer"
        className="bg-neutral-200 dark:bg-neutral-800 border-y border-neutral-200 dark:border-neutral-800"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-neutral-200 dark:bg-neutral-800 lg:border-x lg:border-neutral-200 lg:dark:border-neutral-800">
          {STRIP_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTestStyle(item.id)}
              title={`Uji kecocokan ${item.label} di menu Backward`}
              className="group h-20 px-4 flex items-center justify-center gap-2 bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              {item.showIcon && (
                <Scissors className="w-3.5 h-3.5 opacity-70 shrink-0" aria-hidden="true" />
              )}
              <span className={`${item.styleClass} whitespace-nowrap truncate`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Centered 3-Column Feature Row with Monochrome Engraving Illustrations */}
      <section className="py-20 lg:py-24 bg-transparent">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center space-y-2.5 max-w-xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400">
              Mengapa Pakar Gaya Rambut
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] dark:text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Kenali cara kerja sistem pakar kami.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-10">
            {/* Feature 1 */}
            <div className="text-center space-y-4">
              <FeatureBarberShearsIcon />
              <div className="space-y-2">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white">
                  Forward &amp; Fuzzy
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  Ubah kondisi wajah, ketebalan, dan kebiasaan styling Anda menjadi peringkat
                  potongan terukur berbasis metode centroid Mamdani.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartForward}
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white hover:text-[#C81E1E] dark:hover:text-[#F87171] transition-colors cursor-pointer"
              >
                Buka Forward
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Feature 2 */}
            <div className="text-center space-y-4">
              <FeatureBarberChairIcon />
              <div className="space-y-2">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white">
                  Uji Backward
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  Sudah punya model incaran? Telusuri mundur syarat aturan untuk memastikan
                  apakah potongan itu benar-benar cocok untuk rambut Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBackward}
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white hover:text-[#C81E1E] dark:hover:text-[#F87171] transition-colors cursor-pointer"
              >
                Buka Backward
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Feature 3 */}
            <div className="text-center space-y-4">
              <FeatureStraightRazorIcon />
              <div className="space-y-2">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white">
                  Aturan Wawancara
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  Didukung 7 aturan inti hasil wawancara praktisi barbershop beserta catatan
                  gradasi samping dan peringatan honest-check.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenRules}
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white hover:text-[#C81E1E] dark:hover:text-[#F87171] transition-colors cursor-pointer"
              >
                Lihat Aturan
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Alternating Light Gray Story Split (Barber Pole + Crossed Tools & Stats) */}
      <section className="py-20 lg:py-24 bg-[#F4F4F4] dark:bg-[#141414] border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <BarberPoleComposition />
          </div>

          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400">
                Sumber Pengetahuan
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] dark:text-white tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Dirancang dari wawancara praktisi barber.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-[54ch]">
                Setiap rekomendasi mempertimbangkan proporsi 4 bentuk wajah, ketebalan dan
                pola rambut, arah tumbuh alami, bentuk kepala belakang, serta gradasi
                samping (taper, low fade, mid fade) dari sesi wawancara langsung di Bontang/Samarinda.
              </p>
            </div>

            <div className="border-t border-neutral-300 dark:border-neutral-700 pt-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Bentuk wajah</div>
                <div className="font-display text-3xl font-extrabold text-[#0A0A0A] dark:text-white tabular-nums mt-1">
                  4
                </div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Aturan inti</div>
                <div className="font-display text-3xl font-extrabold text-[#0A0A0A] dark:text-white tabular-nums mt-1">
                  7
                </div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Total fuzzy</div>
                <div className="font-display text-3xl font-extrabold text-[#0A0A0A] dark:text-white tabular-nums mt-1">
                  {FUZZY_RULES.length}
                </div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Model pria</div>
                <div className="font-display text-3xl font-extrabold text-[#0A0A0A] dark:text-white tabular-nums mt-1">
                  {HAIRSTYLES.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sharp Monochrome Lookbook Gallery (Real Human Photographs) */}
      <section className="py-20 lg:py-24 bg-transparent">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400 mb-1.5">
                Katalog Pilihan
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#0A0A0A] dark:text-white tracking-tight">
                Referensi potongan nyata
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                Pilih model di bawah untuk langsung menguji kecocokannya lewat menu Backward.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRules}
              className="text-xs font-bold tracking-[0.06em] uppercase text-[#0A0A0A] dark:text-white hover:text-[#C81E1E] dark:hover:text-[#F87171] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Semua {HAIRSTYLES.length} model
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6 sm:-mx-3.5">
            {featuredStyles.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => onTestStyle(style.id)}
                className="group text-left flex flex-col p-3.5 rounded-none border border-transparent bg-transparent hover:bg-white hover:border-neutral-300 hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:hover:bg-[#1F1F1F] dark:hover:border-neutral-600 focus-visible:bg-white focus-visible:border-neutral-300 focus-visible:shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:focus-visible:bg-[#1F1F1F] dark:focus-visible:border-neutral-600 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-white"
              >
                <div className="overflow-hidden bg-neutral-200 dark:bg-neutral-800 w-full border border-neutral-200 dark:border-neutral-800 group-hover:border-neutral-300 dark:group-hover:border-neutral-600 transition-colors">
                  <StyleCardVisual style={style} aspectClass="aspect-[4/3]" />
                </div>

                <div className="pt-4 pb-1 space-y-1.5 w-full">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    <span>
                      <span className="capitalize">{style.length}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{style.fadeType}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#0A0A0A] dark:text-neutral-300">
                      z {style.targetStyleIndex}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                      {style.name}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 text-neutral-400 dark:text-neutral-500 group-hover:text-[#0A0A0A] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 leading-relaxed line-clamp-2 transition-colors">
                    {style.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Wide Studio Showcase Banner (preserving our real classic barbershop interior photo) */}
          <div className="relative overflow-hidden bg-neutral-900 min-h-[260px] sm:min-h-[320px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative overflow-hidden min-h-[240px]">
              <img
                ref={studioImgRef}
                src={HERO_IMAGE}
                alt="Interior barbershop klasik dengan kursi kulit dan lantai papan catur hitam putih"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center will-change-transform scale-[1.08]"
              />
            </div>
            <div className="lg:col-span-5 bg-[#080808] text-white p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-400">
                Siap Konsultasi
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                Temukan potongan yang paling jujur dengan proporsi Anda.
              </h3>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onStartForward}
                  className="group inline-flex items-stretch border border-white/65 hover:border-white text-white text-xs font-semibold tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="px-5 py-3 flex items-center group-hover:bg-white group-hover:text-[#080808] transition-colors">
                    Mulai Analisis Forward
                  </span>
                  <span className="px-3.5 py-3 border-l border-white/65 group-hover:border-white group-hover:bg-white group-hover:text-[#080808] flex items-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
