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
import { ScrollReveal } from './ScrollReveal';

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
  'border bg-white/95 border-[#DEE2E6] shadow-[0_6px_18px_rgba(4,6,27,0.06)] dark:bg-[#0D1230]/95 dark:border-[#1E2654] lg:bg-transparent lg:dark:bg-transparent lg:border-transparent lg:shadow-none lg:hover:bg-white lg:hover:border-[#FF7100]/55 lg:hover:shadow-[0_12px_28px_rgba(4,6,27,0.12)] lg:dark:hover:bg-[#0D1230] lg:dark:hover:border-[#FF7100]/65 active:bg-white active:border-[#FB5607]/65 active:shadow-[0_10px_28px_rgba(255,113,0,0.16)] dark:active:bg-[#0D1230] dark:active:border-[#FF7100]/75 focus-visible:bg-white focus-visible:border-[#8338EC] focus-visible:shadow-[0_10px_28px_rgba(131,56,236,0.14)] dark:focus-visible:bg-[#0D1230] dark:focus-visible:border-[#8338EC] transition-[background-color,border-color,box-shadow] duration-200';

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
      {/* 1. Full-Bleed Midnight Ink + Burnt Orange Hero */}
      <section className="relative bg-[#04061B] text-[#E9ECEF] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8338EC]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FF7100]/20 blur-3xl"
        />
        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            {/* Left Portrait Frame */}
            <div className="col-span-1 lg:col-span-3 space-y-2.5 order-2 lg:order-1">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FF7100]">
                Potongan Presisi
              </p>
              <div className="relative overflow-hidden bg-[#090D29] border border-[#FF7100]/25 aspect-[3/4] max-h-[340px] lg:max-h-[420px] w-full">
                <img
                  ref={leftImgRef}
                  src={HERO_LEFT_PHOTO}
                  alt="Barber sedang memangkas fade samping pada pelanggan pria"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_20%] will-change-transform"
                />
              </div>
            </div>

            {/* Center Crest + Headline + Signature Split Button */}
            <div className="col-span-2 lg:col-span-6 text-center space-y-5 sm:space-y-6 px-2 sm:px-6 pb-4 lg:pb-0 order-1 lg:order-2">
              <HeroBarbershopCrest />

              <div className="space-y-3">
                <h1
                  className="font-display font-extrabold text-[#E9ECEF] tracking-[-0.02em] leading-[1.06] max-w-xl mx-auto"
                  style={{
                    fontSize: 'clamp(1.95rem, 4.1vw, 3.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  Rekomendasi Gaya Rambut Pria
                </h1>
                <p className="text-sm sm:text-base text-[#E9ECEF]/75 leading-relaxed max-w-md mx-auto">
                  Sistem pakar pangkas rambut berbasis Fuzzy Mamdani, Forward, dan Backward
                  Chaining dari hasil wawancara praktisi barbershop.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onStartForward}
                  className="group inline-flex items-stretch border border-[#FF7100] bg-[#FF7100] hover:bg-[#FB5607] hover:border-[#FB5607] text-[#04061B] hover:text-white text-xs font-extrabold tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9ECEF]"
                >
                  <span className="px-6 py-3 flex items-center">
                    Mulai Forward
                  </span>
                  <span className="px-3.5 py-3 border-l border-[#04061B]/25 group-hover:border-white/30 flex items-center">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBackward}
                  className="px-4 py-3 text-xs font-semibold tracking-[0.06em] text-[#E9ECEF] hover:text-[#FF7100] underline underline-offset-4 decoration-[#8338EC] hover:decoration-[#FF7100] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Uji Backward
                </button>
              </div>
            </div>

            {/* Right Portrait Frame */}
            <div className="col-span-1 lg:col-span-3 space-y-2.5 order-3 lg:order-3">
              <div className="relative overflow-hidden bg-[#090D29] border border-[#8338EC]/35 aspect-[3/4] max-h-[340px] lg:max-h-[420px] w-full">
                <img
                  ref={rightImgRef}
                  src={HERO_RIGHT_PHOTO}
                  alt="Profil potongan rambut pria quiff modern dengan latar gelap studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_18%] will-change-transform"
                />
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B589FF] text-right">
                Wawancara Praktisi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sharp 6-Cell Interactive Model Strip */}
      <section
        aria-label="Akses cepat model rambut populer"
        className="bg-[#DEE2E6] dark:bg-[#1B224B] border-y border-[#DEE2E6] dark:border-[#1B224B]"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[#DEE2E6] dark:bg-[#1B224B] lg:border-x lg:border-[#DEE2E6] lg:dark:border-[#1B224B]">
          {STRIP_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTestStyle(item.id)}
              title={`Uji kecocokan ${item.label} di menu Backward`}
              className="group h-16 sm:h-20 px-3 sm:px-4 flex items-center justify-center bg-[#E9ECEF] dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] hover:bg-[#04061B] hover:text-[#FF7100] dark:hover:bg-[#FF7100] dark:hover:text-[#04061B] active:bg-[#FB5607] active:text-white dark:active:bg-[#FB5607] dark:active:text-white transition-colors cursor-pointer"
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
          <ScrollReveal className="text-center space-y-2.5 max-w-xl mx-auto">
            <p className="font-display text-xs font-bold tracking-[0.1em] uppercase text-[#8338EC] dark:text-[#B589FF]">
              Mengapa Pakar Gaya Rambut
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#04061B] dark:text-[#E9ECEF] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Kenali cara kerja sistem pakar kami.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {/* Feature 1 */}
            <ScrollReveal delay={0} className="h-full">
              <button
                type="button"
                onClick={onStartForward}
                className={`group w-full h-full text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8338EC] ${CARD_BOX_CLASSES}`}
              >
                <FeatureBarberShearsIcon />
                <div className="space-y-2.5 mt-5 flex-1">
                  <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors">
                    Forward &amp; Fuzzy
                  </h3>
                  <p className="text-sm text-[#495057] dark:text-[#CED4DA] group-hover:text-[#04061B] dark:group-hover:text-[#E9ECEF] leading-relaxed max-w-xs mx-auto transition-colors">
                    Ubah kondisi wajah, ketebalan, dan kebiasaan styling Anda menjadi peringkat
                    potongan terukur berbasis metode centroid Mamdani.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#8338EC] dark:text-[#B589FF] group-hover:text-[#FF7100] transition-colors">
                  Buka Forward
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </span>
              </button>
            </ScrollReveal>

            {/* Feature 2 */}
            <ScrollReveal delay={90} className="h-full">
              <button
                type="button"
                onClick={onOpenBackward}
                className={`group w-full h-full text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8338EC] ${CARD_BOX_CLASSES}`}
              >
                <FeatureBarberChairIcon />
                <div className="space-y-2.5 mt-5 flex-1">
                  <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors">
                    Uji Backward
                  </h3>
                  <p className="text-sm text-[#495057] dark:text-[#CED4DA] group-hover:text-[#04061B] dark:group-hover:text-[#E9ECEF] leading-relaxed max-w-xs mx-auto transition-colors">
                    Sudah punya model incaran? Telusuri mundur syarat aturan untuk memastikan
                    apakah potongan itu benar-benar cocok untuk rambut Anda.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#8338EC] dark:text-[#B589FF] group-hover:text-[#FF7100] transition-colors">
                  Buka Backward
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </span>
              </button>
            </ScrollReveal>

            {/* Feature 3 */}
            <ScrollReveal delay={180} className="h-full">
              <button
                type="button"
                onClick={onOpenRules}
                className={`group w-full h-full text-center flex flex-col items-center p-7 sm:p-8 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8338EC] ${CARD_BOX_CLASSES}`}
              >
                <FeatureStraightRazorIcon />
                <div className="space-y-2.5 mt-5 flex-1">
                  <h3 className="font-display text-base font-extrabold tracking-[0.04em] uppercase text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors">
                    Aturan Wawancara
                  </h3>
                  <p className="text-sm text-[#495057] dark:text-[#CED4DA] group-hover:text-[#04061B] dark:group-hover:text-[#E9ECEF] leading-relaxed max-w-xs mx-auto transition-colors">
                    Didukung 7 aturan inti hasil wawancara praktisi barbershop beserta catatan
                    gradasi samping dan peringatan honest-check.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] text-[#8338EC] dark:text-[#B589FF] group-hover:text-[#FF7100] transition-colors">
                  Lihat Aturan
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </span>
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Alternating Ash Surface Story Split with Real Pexels Barber Tools Photo */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#E9ECEF] dark:bg-[#0D1230] border-y border-[#DEE2E6] dark:border-[#1B224B]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <ScrollReveal className="lg:col-span-6">
            <div className="relative overflow-hidden bg-[#04061B] border border-[#CED4DA] dark:border-[#FF7100]/40 aspect-[4/3] w-full">
              <img
                src={STORY_TOOLS_PHOTO}
                alt="Peralatan barbershop klasik asli berupa kuas cukur, pisau cukur lipat, dan sisir gradasi"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={110} className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#FB5607] dark:text-[#FF7100]">
                Sumber Pengetahuan
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#04061B] dark:text-[#E9ECEF] tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Dirancang dari wawancara praktisi barber.
              </h2>
              <p className="text-sm sm:text-base text-[#495057] dark:text-[#CED4DA] leading-relaxed max-w-[54ch]">
                Setiap rekomendasi mempertimbangkan proporsi 4 bentuk wajah, ketebalan dan
                pola rambut, arah tumbuh alami, bentuk kepala belakang, serta gradasi
                samping (taper, low fade, mid fade) dari sesi wawancara langsung di Bontang/Samarinda.
              </p>
            </div>

            <div className="border-t border-[#CED4DA] dark:border-[#1E2654] pt-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-[#495057] dark:text-[#ADB5BD]">Bentuk wajah</div>
                <div className="font-display text-3xl font-extrabold text-[#FF7100] tabular-nums mt-1">
                  4
                </div>
              </div>
              <div>
                <div className="text-xs text-[#495057] dark:text-[#ADB5BD]">Aturan inti</div>
                <div className="font-display text-3xl font-extrabold text-[#8338EC] dark:text-[#B589FF] tabular-nums mt-1">
                  7
                </div>
              </div>
              <div>
                <div className="text-xs text-[#495057] dark:text-[#ADB5BD]">Total fuzzy</div>
                <div className="font-display text-3xl font-extrabold text-[#04061B] dark:text-[#E9ECEF] tabular-nums mt-1">
                  {FUZZY_RULES.length}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#495057] dark:text-[#ADB5BD]">Model pria</div>
                <div className="font-display text-3xl font-extrabold text-[#04061B] dark:text-[#E9ECEF] tabular-nums mt-1">
                  {HAIRSTYLES.length}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Lookbook Gallery — Responsive Box Cards (Visible on Phone/Tablet, Hover Box on Desktop) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DEE2E6] dark:border-[#1B224B] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8338EC] dark:text-[#B589FF] mb-1.5">
                Katalog Pilihan
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#04061B] dark:text-[#E9ECEF] tracking-tight">
                REFERENSI POTONGAN SESUAI SELERAMU
              </h2>
              <p className="text-sm text-[#495057] dark:text-[#CED4DA] mt-1">
                Pilih model di bawah untuk langsung menguji kecocokannya lewat menu Backward.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRules}
              className="text-xs font-bold tracking-[0.06em] uppercase text-[#04061B] dark:text-[#E9ECEF] hover:text-[#FF7100] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Semua {HAIRSTYLES.length} model
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-4 lg:gap-y-6 lg:-mx-3.5">
            {featuredStyles.map((style, idx) => (
              <ScrollReveal key={style.id} delay={(idx % 3) * 75} className="h-full">
                <button
                  type="button"
                  onClick={() => onTestStyle(style.id)}
                  className={`group w-full h-full text-left flex flex-col p-3.5 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8338EC] ${CARD_BOX_CLASSES}`}
                >
                  <div className="overflow-hidden bg-[#E9ECEF] dark:bg-[#13172B] w-full border border-[#DEE2E6] dark:border-[#1E2654] group-hover:border-[#FF7100]/55 transition-colors">
                    <StyleCardVisual style={style} aspectClass="aspect-[4/3]" />
                  </div>

                  <div className="pt-4 pb-1 space-y-1.5 w-full">
                    <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD] group-hover:text-[#495057] dark:group-hover:text-[#CED4DA] transition-colors">
                      <span className="capitalize">{style.length}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{style.fadeType}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-extrabold tracking-tight text-[#04061B] dark:text-[#E9ECEF] group-hover:text-[#FF7100] transition-colors">
                        {style.name}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#8338EC] dark:text-[#B589FF] group-hover:text-[#FF7100] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-sm text-[#495057] dark:text-[#CED4DA] group-hover:text-[#04061B] dark:group-hover:text-[#E9ECEF] leading-relaxed line-clamp-2 transition-colors">
                      {style.summary}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          {/* Wide Studio Showcase Banner — Midnight Ink + Burnt Orange */}
          <ScrollReveal>
            <div className="relative overflow-hidden bg-[#04061B] border border-[#FF7100]/40 min-h-[260px] sm:min-h-[320px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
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
              <div className="lg:col-span-5 bg-[#04061B] text-[#E9ECEF] p-7 sm:p-10 flex flex-col justify-center space-y-5">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#FF7100]">
                  Siap Konsultasi
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-[#E9ECEF]">
                  Temukan potongan yang paling jujur dengan proporsi Anda.
                </h3>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onStartForward}
                    className="group inline-flex items-stretch border border-[#FF7100] bg-[#FF7100] hover:bg-[#FB5607] hover:border-[#FB5607] text-[#04061B] hover:text-white text-xs font-extrabold tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="px-5 py-3 flex items-center">
                      Mulai Analisis Forward
                    </span>
                    <span className="px-3.5 py-3 border-l border-[#04061B]/25 group-hover:border-white/30 flex items-center">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
