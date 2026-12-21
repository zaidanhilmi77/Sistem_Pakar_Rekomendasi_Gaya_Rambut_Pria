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
      <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">
            Working Memory — Fakta Awal Pengguna
          </h3>
          <span className="text-[11px] text-[#6C757D] dark:text-[#ADB5BD]">
            Data input dipakai memicu {CHAINING_RULES.length} aturan produksi maju
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-xs pt-2 border-t border-[#DEE2E6] dark:border-[#1E2654]">
          {Object.entries(facts).map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 pt-1">
              <span className="text-[#6C757D] dark:text-[#ADB5BD]">
                {FACT_LABELS[k as keyof typeof facts]}
              </span>
              <span className="font-medium text-[#04061B] dark:text-[#E9ECEF]">
                {FACT_VALUE_LABELS[v] ?? v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Concluded Models */}
      <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden">
        <div className="px-5 py-3.5 bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">
            Kesimpulan Forward Chaining (Data-Driven)
          </h3>
          <span className="text-xs text-[#6C757D] dark:text-[#ADB5BD] tabular-nums">
            {forwardResult.concludedModels.length} model disimpulkan ·{' '}
            {forwardResult.firedCount} aturan terpicu
          </span>
        </div>

        {forwardResult.concludedModels.length === 0 ? (
          <div className="p-5 text-sm text-[#495057] dark:text-[#ADB5BD]">
            Belum ada aturan model rambut yang terpicu untuk kombinasi fakta ini.
          </div>
        ) : (
          <div className="divide-y divide-[#DEE2E6] dark:divide-[#1E2654]">
            {forwardResult.concludedModels.map((item) => (
              <div
                key={item.model}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                      {item.model}
                    </span>
                    <span className="text-neutral-300 dark:text-[#495057]" aria-hidden="true">·</span>
                    <span className="text-xs font-medium text-[#04061B] dark:text-[#E9ECEF]">
                      {item.source === 'wawancara' ? 'Aturan Wawancara' : 'Aturan Pendukung'}
                    </span>
                    {item.confidence !== undefined && (
                      <>
                        <span className="text-neutral-300 dark:text-[#495057]" aria-hidden="true">·</span>
                        <span className="font-mono text-xs text-[#6C757D] dark:text-[#ADB5BD] tabular-nums">
                          CF ≈ {item.confidence.toFixed(2)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-[#495057] dark:text-[#ADB5BD]">
                    {item.rationales[0]}
                  </p>
                </div>
                <div className="font-mono text-xs text-[#343A40] dark:text-[#CED4DA] whitespace-nowrap shrink-0">
                  Rule {item.ruleCodes.join(', ')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step-by-Step Rule Firing Log */}
      <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#DEE2E6] dark:border-[#1E2654]">
          <h3 className="text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF]">
            Jejak Penalaran Maju (Iterasi Match–Resolve–Act)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] text-[#495057] dark:text-[#ADB5BD]">
              <tr>
                <th className="py-3 px-4 font-semibold">Iterasi</th>
                <th className="py-3 px-4 font-semibold">Aturan</th>
                <th className="py-3 px-4 font-semibold">Premis Terpenuhi (IF)</th>
                <th className="py-3 px-4 font-semibold">Fakta Baru (THEN)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE2E6] dark:divide-[#1E2654]">
              {forwardResult.steps.map((step, idx) => (
                <tr
                  key={`${step.rule.code}-${idx}`}
                  className="hover:bg-[#E9ECEF] dark:hover:bg-[#151C42]"
                >
                  <td className="py-3 px-4 font-mono tabular-nums text-[#6C757D] dark:text-[#ADB5BD] whitespace-nowrap">
                    {step.iteration}.{idx + 1}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="font-mono font-medium text-[#04061B] dark:text-[#E9ECEF]">
                      {step.rule.code}
                    </div>
                    <div className="text-[11px] text-[#04061B] dark:text-[#E9ECEF]">
                      {step.rule.source === 'wawancara' ? 'Wawancara' : 'Pendukung'}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#343A40] dark:text-[#CED4DA] min-w-[200px]">
                    {step.matchedPremises.map((mp, i) => (
                      <div key={`${mp.key}-${i}`} className="flex items-baseline gap-1.5">
                        {mp.isDerived && (
                          <span className="font-mono text-[10px] text-[#FB5607] dark:text-[#FF8C55]">
                            [Antara]
                          </span>
                        )}
                        <span>{formatFactPair(mp.key, mp.value)}</span>
                      </div>
                    ))}
                  </td>
                  <td className="py-3 px-4 text-[#04061B] dark:text-[#E9ECEF] min-w-[200px]">
                    <div className="inline-flex items-start gap-1.5 font-medium">
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#04061B] dark:text-[#E9ECEF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{formatFactPair(step.addedFact.key, step.addedFact.value)}</span>
                    </div>
                  </td>
                </tr>
              ))}
              {forwardResult.steps.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 px-4 text-center text-[#6C757D] dark:text-[#ADB5BD]">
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
