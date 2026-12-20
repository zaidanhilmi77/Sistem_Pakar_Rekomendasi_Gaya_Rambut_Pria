import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CRAFT_IMAGE, HAIRSTYLES, HERO_IMAGE } from '../data/hairstyles';
import { FUZZY_RULES } from '../lib/fuzzyEngine';
import { StyleCardVisual } from './StyleCardVisual';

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

export function HomeSection({
  onStartForward,
  onOpenBackward,
  onOpenRules,
  onTestStyle,
}: HomeSectionProps) {
  const heroImgRef = useRef<HTMLImageElement>(null);
  const craftImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const y = window.scrollY || 0;
      if (heroImgRef.current) {
        const offset = Math.min(Math.max(y * 0.08, -24), 48);
        heroImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      }
      if (craftImgRef.current) {
        const rect = craftImgRef.current.parentElement?.getBoundingClientRect();
        if (rect) {
          const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
          const offset = Math.min(Math.max(-centerDelta * 0.06, -30), 30);
          craftImgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.1)`;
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
    <div className="space-y-20 pb-16 animate-editorial-in">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-3">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#4BB894]">
            Sistem Pakar Pangkas Rambut Pria · Fuzzy Mamdani
          </p>

          <h1
            className="font-display text-stone-950 dark:text-[#F5F1E8] font-semibold tracking-[-0.02em] leading-[1.06] max-w-2xl"
            style={{
              fontSize: 'clamp(2.4rem, 4.1vw, 3.85rem)',
              textWrap: 'balance',
            }}
          >
            Potongan yang pas mengikuti{' '}
            <em className="italic font-medium text-[#1B4D3E] dark:text-[#52BD99]">
              proporsi wajah
            </em>{' '}
            asli Anda
          </h1>

          <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-[58ch]">
            Disusun dari wawancara langsung bersama praktisi barbershop
            (Bontang/Samarinda). Memadukan Fuzzy Mamdani dengan Forward &amp; Backward
            Chaining untuk membaca bentuk wajah, ketebalan rambut, arah tumbuh, bentuk
            kepala belakang, hingga saran gradasi yang jujur.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartForward}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#3FA382] dark:hover:bg-[#52BD99] dark:text-[#0F1412] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#3FA382]"
            >
              Mulai Forward
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenBackward}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-stone-800 dark:text-stone-200 bg-transparent border border-[#CFC8B9] dark:border-[#3A352E] rounded-lg hover:bg-stone-200/50 dark:hover:bg-stone-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Uji Backward
            </button>
            <button
              type="button"
              onClick={onOpenRules}
              className="inline-flex items-center gap-1 px-2 py-3 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-[#F5F1E8] underline decoration-stone-300 dark:decoration-stone-700 underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Basis Aturan
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-stone-800 min-h-[320px] lg:min-h-[430px]">
          <img
            ref={heroImgRef}
            src={HERO_IMAGE}
            alt="Interior barbershop klasik dengan kursi kulit hijau tua dan lantai papan catur"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:h-full will-change-transform scale-[1.08]"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end justify-between p-5 text-[#F5F2EB]">
            <div>
              <p className="text-xs font-medium text-white/95">Studio Barbershop Klasik</p>
              <p className="text-[11px] text-white/75 mt-0.5">
                Foto asli dokumentasi · Referensi katalog potongan pria
              </p>
            </div>
            <span className="font-mono text-[11px] text-white/80 tabular-nums shrink-0">
              {HAIRSTYLES.length} Model
            </span>
          </div>
        </div>
      </section>

      {/* Open Hairline Metric Band (Anti-Slop — No Boxed Islands) */}
      <section
        aria-label="Ringkasan sistem"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#D8D1C2] dark:border-[#2E2B26] divide-y lg:divide-y-0 lg:divide-x divide-[#D8D1C2] dark:divide-[#2E2B26]"
      >
        <div className="py-6 px-4 sm:px-6">
          <div className="font-display text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tabular-nums">
            4
          </div>
          <div className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
            Bentuk wajah hasil wawancara
          </div>
        </div>
        <div className="py-6 px-4 sm:px-6">
          <div className="font-display text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tabular-nums">
            7
          </div>
          <div className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
            Aturan inti praktisi barber
          </div>
        </div>
        <div className="py-6 px-4 sm:px-6">
          <div className="font-display text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tabular-nums">
            {FUZZY_RULES.length}
          </div>
          <div className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
            Total aturan IF-THEN fuzzy
          </div>
        </div>
        <div className="py-6 px-4 sm:px-6">
          <div className="font-display text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tabular-nums">
            {HAIRSTYLES.length}
          </div>
          <div className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
            Referensi foto pria asli
          </div>
        </div>
      </section>

      {/* Craft & Method Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-stone-800 min-h-[280px]">
          <img
            ref={craftImgRef}
            src={CRAFT_IMAGE}
            alt="Barber memangkas bagian samping rambut pelanggan pria dengan clipper di barbershop"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center lg:h-full will-change-transform scale-[1.1]"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end p-5">
            <p className="text-xs text-white/90 leading-snug">
              Gradasi samping &amp; arah tumbuh rambut dicek sebelum menentukan tinggi potongan.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-semibold text-stone-950 dark:text-[#F5F1E8] tracking-tight">
              Cara kerja yang jujur dan bisa ditelusuri
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-[60ch]">
              Bukan tebak-tebakan acak. Setiap saran potongan dihitung dari kurva keanggotaan,
              aturan wawancara narasumber, serta verifikasi dua arah.
            </p>
          </div>

          <div className="divide-y divide-[#D8D1C2] dark:divide-[#2E2B26] border-t border-b border-[#D8D1C2] dark:border-[#2E2B26]">
            <div className="py-5 grid grid-cols-12 gap-4 items-baseline">
              <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359] tabular-nums">
                01
              </span>
              <div className="col-span-10 sm:col-span-11 space-y-1">
                <h3 className="text-base font-semibold text-stone-950 dark:text-[#F5F1E8]">
                  Input &amp; Fuzzifikasi
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Masukkan rasio wajah, ketegasan rahang, jenis dan ketebalan rambut, hingga
                  kebiasaan penataan. Nilai tegas dipetakan ke derajat keanggotaan segitiga dan trapesium.
                </p>
              </div>
            </div>

            <div className="py-5 grid grid-cols-12 gap-4 items-baseline">
              <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359] tabular-nums">
                02
              </span>
              <div className="col-span-10 sm:col-span-11 space-y-1">
                <h3 className="text-base font-semibold text-stone-950 dark:text-[#F5F1E8]">
                  Fuzzy Mamdani, Forward &amp; Backward
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Jalankan inferensi Min-Max, telusuri penalaran maju dari fakta ke rekomendasi,
                  atau uji mundur apakah model idaman Anda benar-benar sesuai kondisi rambut.
                </p>
              </div>
            </div>

            <div className="py-5 grid grid-cols-12 gap-4 items-baseline">
              <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359] tabular-nums">
                03
              </span>
              <div className="col-span-10 sm:col-span-11 space-y-1">
                <h3 className="text-base font-semibold text-stone-950 dark:text-[#F5F1E8]">
                  Defuzzifikasi &amp; Catatan Barber
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Metode centroid menghasilkan indeks 0–100 untuk memeringkat potongan terbaik,
                  lengkap dengan saran gradasi samping dan kombinasi yang sebaiknya dihindari.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lookbook Gallery with Real Human Photographs */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D8D1C2] dark:border-[#2E2B26] pb-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-stone-950 dark:text-[#F5F1E8] tracking-tight">
              Referensi potongan nyata
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Klik model mana saja untuk langsung menguji kecocokannya dengan wajah Anda di menu Backward.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRules}
            className="text-sm font-medium text-[#1B4D3E] dark:text-[#52BD99] hover:opacity-80 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-opacity"
          >
            Lihat semua {HAIRSTYLES.length} model
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {featuredStyles.map((style) => (
            <button
              key={style.id}
              type="button"
              onClick={() => onTestStyle(style.id)}
              className="group text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] dark:focus-visible:outline-[#3FA382] rounded-xl"
            >
              <div className="rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-800 w-full">
                <StyleCardVisual style={style} aspectClass="aspect-[4/3]" />
              </div>

              <div className="pt-3.5 space-y-1.5 w-full">
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    <span className="capitalize">{style.length}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{style.fadeType}</span>
                  </span>
                  <span className="font-mono tabular-nums text-[#9A6B2F] dark:text-[#D4A359]">
                    z {style.targetStyleIndex}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-stone-950 dark:text-[#F5F1E8] group-hover:text-[#1B4D3E] dark:group-hover:text-[#52BD99] transition-colors">
                    {style.name}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#1B4D3E] dark:group-hover:text-[#52BD99] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                  {style.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
