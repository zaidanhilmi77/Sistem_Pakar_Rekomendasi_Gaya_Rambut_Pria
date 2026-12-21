import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HAIRSTYLES, HERO_IMAGE } from '../data/hairstyles';
import { FUZZY_RULES } from '../lib/fuzzyEngine';
import { StyleCardVisual } from './StyleCardVisual';
import {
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
const STORY_TOOLS_PHOTO = '/src/assets/images/real_barber_tools.jpg';

const UNIFORM_LABEL_CLASS =
  'font-display text-xs font-bold tracking-[0.1em] uppercase';

const STRIP_STYLES: Array<{
  id: string;
  label: string;
  styleClass: string;
}> = [
  { id: 'textured-crop', label: 'French Crop', styleClass: UNIFORM_LABEL_CLASS },
  { id: 'taper-quiff', label: 'Taper Quiff', styleClass: UNIFORM_LABEL_CLASS },
  { id: 'side-part-classic', label: 'Side Part', styleClass: UNIFORM_LABEL_CLASS },
  { id: 'curly-taper-top', label: 'Curly Taper', styleClass: UNIFORM_LABEL_CLASS },
  { id: 'modern-mullet', label: 'Modern Mullet', styleClass: UNIFORM_LABEL_CLASS },
  { id: 'two-block-korean', label: 'Two Block', styleClass: UNIFORM_LABEL_CLASS },
];

const CARD_BOX_CLASSES =
  'border bg-white/95 border-neutral-200 shadow-[0_6px_18px_rgba(0,0,0,0.04)] dark:bg-[#141414]/95 dark:border-neutral-800 lg:bg-transparent lg:dark:bg-transparent lg:border-transparent lg:shadow-none lg:hover:bg-white lg:hover:border-neutral-300 lg:hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)] lg:dark:hover:bg-[#1F1F1F] lg:dark:hover:border-neutral-600 active:bg-white active:border-neutral-300 active:shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:active:bg-[#1F1F1F] dark:active:border-neutral-600 focus-visible:bg-white focus-visible:border-neutral-300 focus-visible:shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:focus-visible:bg-[#1F1F1F] dark:focus-visible:border-neutral-600 transition-[background-color,border-color,box-shadow] duration-200';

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
      const isDesktop = window.innerWidth >= 1024;
      if (leftImgRef.current) {
        const offset = isDesktop ? Math.min(Math.max(y * 0.08, -18), 38) : 0;
        leftImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(${isDesktop ? 1.08 : 1.01})`;
      }
      if (rightImgRef.current) {
        const offset = isDesktop ? Math.min(Math.max(-y * 0.06, -34), 20) : 0;
        rightImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(${isDesktop ? 1.08 : 1.01})`;
      }
      if (studioImgRef.current) {
        const rect = studioImgRef.current.parentElement?.getBoundingClientRect();
        if (rect) {
          const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
          const offset = Math.min(Math.max(-centerDelta * 0.05, -24), 24);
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
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredStyles = FEATURED_IDS.map((id) => HAIRSTYLES.find((s) => s.id === id)).filter(
    (s): s is (typeof HAIRSTYLES)[number] => Boolean(s)
  );

  return (
    <div className="animate-editorial-in">
      {/* 1. Full-Bleed Jet-Black Poster Hero (balanced on mobile, tablet 2-col photos, desktop 3-col) */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            {/* Left Portrait Frame */}
            <div className="col-span-1 lg:col-span-3 space-y-2.5 order-2 lg:order-1">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-300">
                Potongan Presisi
              </p>
              <div className="relative overflow-hidden bg-neutral-900 aspect-[3/4] max-h-[340px] lg:max-h-[420px] w-full">
                <img
                  ref={leftImgRef}
                  src={HERO_LEFT_PHOTO}
                  alt="Barber sedang memangkas fade samping pada pelanggan pria"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_20%] will-change-transform"
                />
              </div>
            </div>

            {/* Center Crest + Headline + Signature Split Outline Button */}
            <div className="col-span-2 lg:col-span-6 text-center space-y-5 sm:space-y-6 px-2 sm:px-6 pb-4 lg:pb-0 order-1 lg:order-2">
              <HeroBarbershopCrest />

              <div className="space-y-3">
                <h1
                  className="font-display font-extrabold text-white tracking-[-0.02em] leading-[1.06] max-w-xl mx-auto"
                  style={{
                    fontSize: 'clamp(1.95rem, 4.1vw, 3.65rem)',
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

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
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
            <div className="col-span-1 lg:col-span-3 space-y-2.5 order-3 lg:order-3">
              <div className="relative overflow-hidden bg-neutral-900 aspect-[3/4] max-h-[340px] lg:max-h-[420px] w-full">
                <img
                  ref={rightImgRef}
                  src={HERO_RIGHT_PHOTO}
                  alt="Profil potongan rambut pria quiff modern dengan latar gelap studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_18%] will-change-transform"
                />
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-300 text-right">
                Wawancara Praktisi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sharp 6-Cell Interactive Model Strip */}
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
              className="group h-16 sm:h-20 px-3 sm:px-4 flex items-center justify-center bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] active:bg-[#0A0A0A] active:text-white dark:active:bg-white dark:active:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <span className={`${item.styleClass} whitespace-nowrap truncate`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Centered 3-Column Feature Row with Centered Circle Icons & Responsive Hover/Tap Box */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-14">
          <div className="text-center space-y-2.5 max-w-xl mx-auto">
            <p className="font-display text-xs font-bold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400">
              Mengapa Pakar Gaya Rambut
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A0A0A] dark:text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Kenali cara kerja sistem pakar kami.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {/* Feature 1 */}
            <button
              type="button"
              onClick={onStartForward}
              className={`group text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-white ${CARD_BOX_CLASSES}`}
            >
              <FeatureBarberShearsIcon />
              <div className="space-y-2.5 mt-5 flex-1">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                  Forward &amp; Fuzzy
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 leading-relaxed max-w-xs mx-auto transition-colors">
                  Ubah kondisi wajah, ketebalan, dan kebiasaan styling Anda menjadi peringkat
                  potongan terukur berbasis metode centroid Mamdani.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                Buka Forward
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </span>
            </button>

            {/* Feature 2 */}
            <button
              type="button"
              onClick={onOpenBackward}
              className={`group text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-white ${CARD_BOX_CLASSES}`}
            >
              <FeatureBarberChairIcon />
              <div className="space-y-2.5 mt-5 flex-1">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                  Uji Backward
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 leading-relaxed max-w-xs mx-auto transition-colors">
                  Sudah punya model incaran? Telusuri mundur syarat aturan untuk memastikan
                  apakah potongan itu benar-benar cocok untuk rambut Anda.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                Buka Backward
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </span>
            </button>

            {/* Feature 3 */}
            <button
              type="button"
              onClick={onOpenRules}
              className={`group text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-white ${CARD_BOX_CLASSES}`}
            >
              <FeatureStraightRazorIcon />
              <div className="space-y-2.5 mt-5 flex-1">
                <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                  Aturan Wawancara
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 leading-relaxed max-w-xs mx-auto transition-colors">
                  Didukung 7 aturan inti hasil wawancara praktisi barbershop beserta catatan
                  gradasi samping dan peringatan honest-check.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#0A0A0A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-[#F87171] transition-colors">
                Lihat Aturan
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Alternating Light Gray Story Split with Real Pexels Barber Tools Photo */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F4F4F4] dark:bg-[#141414] border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-neutral-900 border border-neutral-300 dark:border-neutral-700 aspect-[4/3] w-full">
              <img
                src={STORY_TOOLS_PHOTO}
                alt="Peralatan barbershop klasik asli berupa kuas cukur, pisau cukur lipat, dan sisir gradasi"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400">
                Sumber Pengetahuan
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A0A0A] dark:text-white tracking-tight leading-[1.1]"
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

      {/* 5. Lookbook Gallery — Responsive Box Cards (Visible on Phone/Tablet, Hover Box on Desktop) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 dark:text-neutral-400 mb-1.5">
                Katalog Pilihan
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#0A0A0A] dark:text-white tracking-tight">
                REFERENSI POTONGAN SESUAI SELERAMU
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-4 lg:gap-y-6 lg:-mx-3.5">
            {featuredStyles.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => onTestStyle(style.id)}
                className={`group text-left flex flex-col p-3.5 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-white ${CARD_BOX_CLASSES}`}
              >
                <div className="overflow-hidden bg-neutral-200 dark:bg-neutral-800 w-full border border-neutral-200 dark:border-neutral-800 group-hover:border-neutral-300 dark:group-hover:border-neutral-600 transition-colors">
                  <StyleCardVisual style={style} aspectClass="aspect-[4/3]" />
                </div>

                <div className="pt-4 pb-1 space-y-1.5 w-full">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    <span className="capitalize">{style.length}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{style.fadeType}</span>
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

          {/* Wide Studio Showcase Banner */}
          <div className="relative overflow-hidden bg-neutral-900 min-h-[260px] sm:min-h-[320px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative overflow-hidden min-h-[220px] sm:min-h-[260px]">
              <img
                ref={studioImgRef}
                src={HERO_IMAGE}
                alt="Interior barbershop klasik dengan kursi kulit dan lantai papan catur hitam putih"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center will-change-transform scale-[1.08]"
              />
            </div>
            <div className="lg:col-span-5 bg-[#080808] text-white p-7 sm:p-10 flex flex-col justify-center space-y-5">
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
