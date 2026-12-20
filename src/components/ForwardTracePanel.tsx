import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { FaceShapeKey, FuzzyInputs } from '../types';
import {
  CHAINING_RULES,
  extractFactsFromInputs,
  FACT_LABELS,
  FACT_VALUE_LABELS,
  formatFactPair,
  runForwardChaining,
} from '../lib/chainingEngine';

interface ForwardTracePanelProps {
  inputs: FuzzyInputs;
  detectedFaceShape: FaceShapeKey;
}

export function ForwardTracePanel({ inputs, detectedFaceShape }: ForwardTracePanelProps) {
  const facts = useMemo(
    () => extractFactsFromInputs(inputs, detectedFaceShape),
    [inputs, detectedFaceShape]
  );

  const forwardResult = useMemo(() => runForwardChaining(facts), [facts]);

  return (
    <div className="space-y-6">
      {/* Shared Initial Facts (Working Memory Awal) */}
      <div className="bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Working Memory — Fakta Awal Pengguna
          </h3>
          <span className="text-[11px] text-stone-500 dark:text-stone-400">
            Data input dipakai memicu {CHAINING_RULES.length} aturan produksi maju
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-xs pt-2 border-t border-[#E8E2D6] dark:border-[#26231F]">
          {Object.entries(facts).map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 pt-1">
              <span className="text-stone-500 dark:text-stone-400">
                {FACT_LABELS[k as keyof typeof facts]}
              </span>
              <span className="font-medium text-stone-950 dark:text-[#F5F1E8]">
                {FACT_VALUE_LABELS[v] ?? v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Concluded Models */}
      <div className="bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F3EFE6] dark:bg-[#22201C] border-b border-[#DDD7C9] dark:border-[#2E2B26] flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Kesimpulan Forward Chaining (Data-Driven)
          </h3>
          <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
            {forwardResult.concludedModels.length} model disimpulkan ·{' '}
            {forwardResult.firedCount} aturan terpicu
          </span>
        </div>

        {forwardResult.concludedModels.length === 0 ? (
          <div className="p-5 text-sm text-stone-600 dark:text-stone-400">
            Belum ada aturan model rambut yang terpicu untuk kombinasi fakta ini.
          </div>
        ) : (
          <div className="divide-y divide-[#E8E2D6] dark:divide-[#26231F]">
            {forwardResult.concludedModels.map((item) => (
              <div
                key={item.model}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
                      {item.model}
                    </span>
                    <span className="text-stone-300 dark:text-stone-600" aria-hidden="true">·</span>
                    <span className="text-xs font-medium text-[#1B4D3E] dark:text-[#52BD99]">
                      {item.source === 'wawancara' ? 'Aturan Wawancara' : 'Aturan Pendukung'}
                    </span>
                    {item.confidence !== undefined && (
                      <>
                        <span className="text-stone-300 dark:text-stone-600" aria-hidden="true">·</span>
                        <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                          CF ≈ {item.confidence.toFixed(2)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    {item.rationales[0]}
                  </p>
                </div>
                <div className="font-mono text-xs text-stone-700 dark:text-stone-300 whitespace-nowrap shrink-0">
                  Rule {item.ruleCodes.join(', ')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step-by-Step Rule Firing Log */}
      <div className="bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#DDD7C9] dark:border-[#2E2B26]">
          <h3 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Jejak Penalaran Maju (Iterasi Match–Resolve–Act)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F3EFE6] dark:bg-[#22201C] border-b border-[#DDD7C9] dark:border-[#2E2B26] text-stone-600 dark:text-stone-400">
              <tr>
                <th className="py-3 px-4 font-semibold">Iterasi</th>
                <th className="py-3 px-4 font-semibold">Aturan</th>
                <th className="py-3 px-4 font-semibold">Premis Terpenuhi (IF)</th>
                <th className="py-3 px-4 font-semibold">Fakta Baru (THEN)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2D6] dark:divide-[#26231F]">
              {forwardResult.steps.map((step, idx) => (
                <tr
                  key={`${step.rule.code}-${idx}`}
                  className="hover:bg-[#F3EFE6]/80 dark:hover:bg-[#22201C]/80"
                >
                  <td className="py-3 px-4 font-mono tabular-nums text-stone-500 dark:text-stone-400 whitespace-nowrap">
                    {step.iteration}.{idx + 1}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="font-mono font-medium text-stone-950 dark:text-[#F5F1E8]">
                      {step.rule.code}
                    </div>
                    <div className="text-[11px] text-[#1B4D3E] dark:text-[#52BD99]">
                      {step.rule.source === 'wawancara' ? 'Wawancara' : 'Pendukung'}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-stone-700 dark:text-stone-300 min-w-[200px]">
                    {step.matchedPremises.map((mp, i) => (
                      <div key={`${mp.key}-${i}`} className="flex items-baseline gap-1.5">
                        {mp.isDerived && (
                          <span className="font-mono text-[10px] text-[#9A6B2F] dark:text-[#D4A359]">
                            [Antara]
                          </span>
                        )}
                        <span>{formatFactPair(mp.key, mp.value)}</span>
                      </div>
                    ))}
                  </td>
                  <td className="py-3 px-4 text-stone-950 dark:text-[#F5F1E8] min-w-[200px]">
                    <div className="inline-flex items-start gap-1.5 font-medium">
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#52BD99] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{formatFactPair(step.addedFact.key, step.addedFact.value)}</span>
                    </div>
                  </td>
                </tr>
              ))}
              {forwardResult.steps.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 px-4 text-center text-stone-500 dark:text-stone-400">
                    Tidak ada aturan yang terpicu.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
