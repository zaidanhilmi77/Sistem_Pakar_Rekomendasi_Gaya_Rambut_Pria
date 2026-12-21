import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FADE_GUIDE, HAIRSTYLES } from '../data/hairstyles';
import {
  formatRuleAntecedent,
  FUZZY_RULES,
  FUZZY_VARIABLES,
} from '../lib/fuzzyEngine';
import { MembershipChart } from './FuzzyCharts';
import { StyleCardVisual } from './StyleCardVisual';
import { ScrollReveal } from './ScrollReveal';

type KbTab = 'aturan' | 'variabel' | 'katalog';

export function KnowledgeBaseSection() {
  const [tab, setTab] = useState<KbTab>('aturan');
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'semua' | 'wawancara' | 'pendukung'>('semua');
  const [lengthFilter, setLengthFilter] = useState<'semua' | 'pendek' | 'sedang' | 'panjang'>('semua');

  const filteredRules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FUZZY_RULES.filter((rule) => {
      if (sourceFilter !== 'semua' && rule.source !== sourceFilter) return false;
      if (!q) return true;
      const text = `${rule.code} ${formatRuleAntecedent(rule)} ${rule.output} ${rule.rationale} ${rule.suggestedStyles.join(' ')}`.toLowerCase();
      return text.includes(q);
    });
  }, [searchQuery, sourceFilter]);

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HAIRSTYLES.filter((style) => {
      if (lengthFilter !== 'semua' && style.length !== lengthFilter) return false;
      if (!q) return true;
      const text = `${style.name} ${style.summary} ${style.fadeType} ${style.suitableFaces.join(' ')} ${style.suitableTextures.join(' ')} ${style.length}`.toLowerCase();
      return text.includes(q);
    });
  }, [searchQuery, lengthFilter]);

  return (
    <div className="space-y-8 pb-16 animate-editorial-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEE2E6] dark:border-[#1E2654] pb-5">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#04061B] dark:text-[#E9ECEF] tracking-tight">
            Basis Pengetahuan & Aturan
          </h1>
          <p className="text-sm text-[#495057] dark:text-[#ADB5BD] mt-1 max-w-[68ch]">
            Mencakup 7 aturan inti hasil wawancara praktisi barbershop (W01–W07) yang
            dilengkapi aturan pendukung Fuzzy Mamdani, panduan gradasi samping, dan{' '}
            {HAIRSTYLES.length} model pangkas rambut pria.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none w-fit shrink-0">
          {(
            [
              { id: 'aturan', label: 'Aturan IF-THEN' },
              { id: 'variabel', label: 'Fungsi Keanggotaan' },
              { id: 'katalog', label: 'Katalog & Gradasi' },
            ] as Array<{ id: KbTab; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSearchQuery('');
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                  : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rules Tab */}
      {tab === 'aturan' && (
        <div className="space-y-5">
          {/* Interview note */}
          <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-5 text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed">
            <span className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">Catatan validasi narasumber: </span>
            Tujuh aturan berkode <span className="font-mono text-[#04061B] dark:text-[#E9ECEF]">W01–W07</span> disusun
            dari hasil wawancara dua sesi (±29 menit) dengan praktisi barber berpengalaman sejak
            2021. Nilai keyakinan pakar tercatat <span className="font-mono tabular-nums">±0,8</span>{' '}
            untuk wajah bulat + rambut lurus dan{' '}
            <span className="font-mono tabular-nums">0,7–0,8</span> untuk model taper serbaguna.
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-neutral-400 dark:text-[#6C757D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode aturan, bentuk wajah, atau model..."
                className="w-full pl-9 pr-3 py-2 text-sm text-[#04061B] dark:text-[#E9ECEF] placeholder:text-neutral-400 dark:placeholder:text-[#6C757D] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none w-fit">
              {(
                [
                  { id: 'semua', label: 'Semua' },
                  { id: 'wawancara', label: 'Wawancara (7)' },
                  { id: 'pendukung', label: 'Pendukung (17)' },
                ] as const
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setSourceFilter(src.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${
                    sourceFilter === src.id
                      ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                      : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] text-[#495057] dark:text-[#ADB5BD]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Kode</th>
                  <th className="py-3 px-4 font-semibold">Sumber</th>
                  <th className="py-3 px-4 font-semibold">Kondisi (IF)</th>
                  <th className="py-3 px-4 font-semibold">Output (THEN)</th>
                  <th className="py-3 px-4 font-semibold">Rasional & Contoh Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE2E6] dark:divide-[#1E2654]">
                {filteredRules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-[#E9ECEF] dark:hover:bg-[#151C42]">
                    <td className="py-3.5 px-4 font-mono font-medium text-[#04061B] dark:text-[#E9ECEF] whitespace-nowrap align-top">
                      {rule.code}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap align-top text-[#495057] dark:text-[#ADB5BD]">
                      {rule.source === 'wawancara' ? (
                        <div>
                          <span className="font-medium text-[#04061B] dark:text-[#E9ECEF]">Wawancara</span>
                          {rule.expertConfidence !== undefined && (
                            <div className="font-mono text-[11px] text-[#6C757D] dark:text-[#ADB5BD] tabular-nums mt-0.5">
                              CF ≈ {rule.expertConfidence.toFixed(2)}
                            </div>
                          )}
                        </div>
                      ) : (
                        'Pendukung'
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#04061B] dark:text-[#E9ECEF] align-top min-w-[200px]">
                      {formatRuleAntecedent(rule)}
                    </td>
                    <td className="py-3.5 px-4 capitalize font-medium text-[#04061B] dark:text-[#E9ECEF] whitespace-nowrap align-top">
                      {rule.output}
                    </td>
                    <td className="py-3.5 px-4 text-[#495057] dark:text-[#ADB5BD] align-top min-w-[280px]">
                      <p>{rule.rationale}</p>
                      <p className="text-[11px] text-[#6C757D] dark:text-[#ADB5BD] mt-1">
                        Contoh: {rule.suggestedStyles.join(', ')}
                      </p>
                    </td>
                  </tr>
                ))}
                {filteredRules.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[#6C757D] dark:text-[#ADB5BD] text-sm">
                      Tidak ada aturan yang sesuai dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Variables Tab */}
      {tab === 'variabel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.values(FUZZY_VARIABLES).map((varDef) => (
            <div
              key={varDef.id}
              className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-6 space-y-4"
            >
              <div>
                <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">
                  Domain{' '}
                  <span className="font-mono tabular-nums">
                    [{varDef.min}, {varDef.max}]
                  </span>{' '}
                  {varDef.unit}
                </div>
                <p className="text-xs text-[#495057] dark:text-[#ADB5BD] mt-1">{varDef.description}</p>
              </div>
              <MembershipChart variable={varDef} />
              <div className="pt-3 border-t border-[#DEE2E6] dark:border-[#1E2654] space-y-1.5 text-xs">
                {varDef.terms.map((term) => (
                  <div key={term.id} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#04061B] dark:text-[#E9ECEF]">{term.label}</span>
                    <span className="font-mono text-[#6C757D] dark:text-[#ADB5BD] tabular-nums">
                      {term.shape.kind === 'tri' ? 'Triangular' : 'Trapezoidal'} [
                      {term.shape.params.join(', ')}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Catalog & Fade Terminology Tab */}
      {tab === 'katalog' && (
        <div className="space-y-6">
          {/* Technical Fade Reference from Interview Page 3 */}
          <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden">
            <div className="px-5 py-3.5 bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654]">
              <h2 className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                Istilah Gradasi Samping (Hasil Wawancara Barber)
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DEE2E6] dark:divide-[#1E2654]">
              {FADE_GUIDE.map((item) => (
                <div key={item.name} className="p-4 space-y-1">
                  <div className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">{item.name}</div>
                  <div className="font-mono text-[11px] text-[#04061B] dark:text-[#E9ECEF]">{item.spec}</div>
                  <p className="text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed pt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-neutral-400 dark:text-[#6C757D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari model, jenis gradasi, atau bentuk wajah..."
                className="w-full pl-9 pr-3 py-2 text-sm text-[#04061B] dark:text-[#E9ECEF] placeholder:text-neutral-400 dark:placeholder:text-[#6C757D] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none w-fit">
              {(['semua', 'pendek', 'sedang', 'panjang'] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setLengthFilter(len)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-none capitalize transition-colors whitespace-nowrap cursor-pointer ${
                    lengthFilter === len
                      ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                      : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                  }`}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredStyles.map((style, idx) => (
              <ScrollReveal key={style.id} delay={(idx % 4) * 55} className="h-full">
              <article
                className="group bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden flex flex-col h-full"
              >
                <StyleCardVisual style={style} />
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">
                      <span className="capitalize">{style.length}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{style.fadeType}</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF] mt-1">
                      {style.name}
                    </h3>
                    <p className="text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed mt-1.5">
                      {style.summary}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-[#DEE2E6] dark:border-[#1E2654] text-[11px] text-[#6C757D] dark:text-[#ADB5BD] space-y-1">
                    <div>
                      Wajah cocok:{' '}
                      <span className="capitalize text-[#343A40] dark:text-[#CED4DA]">
                        {style.suitableFaces.join(', ')}
                      </span>
                    </div>
                    {style.interviewNote && (
                      <div className="text-[#04061B] dark:text-[#E9ECEF]">{style.interviewNote}</div>
                    )}
                    <div className="font-mono tabular-nums">
                      Perawatan {style.targetMaintenance}/10
                    </div>
                  </div>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
