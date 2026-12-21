import { useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CornerDownRight,
  XCircle,
} from 'lucide-react';
import {
  BackHeadShape,
  FaceShapeKey,
  FuzzyInputs,
  FuzzyResult,
  HairGrowthDirection,
} from '../types';
import { HAIRSTYLES } from '../data/hairstyles';
import {
  CHAINING_GOAL_MODELS,
  extractFactsFromInputs,
  runBackwardChaining,
} from '../lib/chainingEngine';
import { FACE_SHAPE_PRESETS } from '../lib/fuzzyEngine';
import { FaceShapeIcon } from './FaceShapeIcon';
import { StyleCardVisual } from './StyleCardVisual';

interface BackwardSectionProps {
  inputs: FuzzyInputs;
  result: FuzzyResult;
  goalModel: string;
  onChangeGoalModel: (model: string) => void;
  onChangeInputs: (next: FuzzyInputs) => void;
  onOpenForward: () => void;
}

export function BackwardSection({
  inputs,
  result,
  goalModel,
  onChangeGoalModel,
  onChangeInputs,
  onOpenForward,
}: BackwardSectionProps) {
  const facts = useMemo(
    () => extractFactsFromInputs(inputs, result.detectedFaceShape),
    [inputs, result.detectedFaceShape]
  );

  const backwardResult = useMemo(
    () => runBackwardChaining(goalModel, facts),
    [goalModel, facts]
  );

  const selectedStyle = useMemo(
    () => HAIRSTYLES.find((s) => s.name === goalModel),
    [goalModel]
  );

  const setFaceShape = (key: FaceShapeKey) => {
    const preset = FACE_SHAPE_PRESETS.find((p) => p.key === key);
    if (!preset) return;
    onChangeInputs({
      ...inputs,
      faceShapeOverride: key,
      faceRatio: preset.faceRatio,
      jawSharpness: preset.jawSharpness,
    });
  };

  const setTexturePreset = (val: 'lurus' | 'ikal' | 'keriting') => {
    const map = { lurus: 1.8, ikal: 5.0, keriting: 8.5 };
    onChangeInputs({ ...inputs, hairTexture: map[val] });
  };

  const setVolumePreset = (val: 'tipis' | 'sedang' | 'tebal') => {
    const map = { tipis: 2.0, sedang: 5.2, tebal: 8.4 };
    onChangeInputs({ ...inputs, hairVolume: map[val] });
  };

  const setMaintenancePreset = (val: 'praktis' | 'sedang' | 'styling') => {
    const map = { praktis: 2.0, sedang: 5.0, styling: 8.2 };
    onChangeInputs({ ...inputs, maintenance: map[val] });
  };

  const setBackHead = (val: BackHeadShape) => {
    onChangeInputs({ ...inputs, backHeadShape: val });
  };

  const setGrowth = (val: HairGrowthDirection) => {
    onChangeInputs({ ...inputs, hairGrowth: val });
  };

  return (
    <div className="space-y-8 pb-16 animate-editorial-in">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEE2E6] dark:border-[#1E2654] pb-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#8338EC] dark:text-[#B589FF] mb-1">
            Goal-Driven · Verifikasi Hipotesis
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#04061B] dark:text-[#E9ECEF] tracking-tight">
            Backward Chaining
          </h1>
          <p className="text-sm text-[#495057] dark:text-[#ADB5BD] mt-1 max-w-[66ch]">
            Pilih model rambut incaran sebagai hipotesis terlebih dahulu, lalu sistem
            mengecek mundur apakah fakta bentuk wajah, jenis rambut, dan kebiasaan Anda
            memenuhi syarat aturan model tersebut.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenForward}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#04061B] dark:text-[#E9ECEF] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none hover:bg-[#E9ECEF] dark:hover:bg-[#151C42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Cari saran di Forward
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Top Goal Hypothesis Card with Real Portrait Preview */}
      <section
        aria-label="Pilih hipotesis model rambut target"
        className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <div className="md:col-span-4 lg:col-span-3">
          {selectedStyle ? (
            <StyleCardVisual
              style={selectedStyle}
              aspectClass="aspect-[4/3] md:aspect-auto md:h-full"
            />
          ) : (
            <div className="w-full h-48 md:h-full bg-[#E9ECEF] dark:bg-[#151C42]" />
          )}
        </div>

        <div className="md:col-span-8 lg:col-span-9 p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex-1 space-y-1.5">
              <label
                htmlFor="backwardGoalSelect"
                className="block text-xs font-semibold text-[#343A40] dark:text-[#CED4DA]"
              >
                Hipotesis / Target Model Rambut (Goal)
              </label>
              <select
                id="backwardGoalSelect"
                value={goalModel}
                onChange={(e) => onChangeGoalModel(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-medium text-[#04061B] dark:text-[#E9ECEF] bg-[#E9ECEF] dark:bg-[#090D29] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100] transition-colors"
              >
                {CHAINING_GOAL_MODELS.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD] tabular-nums shrink-0 sm:text-right">
              {backwardResult.ruleTraces.length} aturan diuji mundur
            </div>
          </div>

          {/* Verdict Summary */}
          <div className="pt-4 border-t border-[#DEE2E6] dark:border-[#1E2654] flex items-start gap-3">
            {backwardResult.status === 'terbukti' && (
              <CheckCircle2
                className="w-5 h-5 text-[#04061B] dark:text-[#E9ECEF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            {backwardResult.status === 'sebagian' && (
              <AlertCircle
                className="w-5 h-5 text-[#FB5607] dark:text-[#FF8C55] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            {backwardResult.status === 'tidak_terbukti' && (
              <XCircle
                className="w-5 h-5 text-red-700 dark:text-red-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}

            <div className="space-y-1.5 text-sm">
              <div className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                Status Verifikasi: {backwardResult.statusLabel}
              </div>
              <p className="text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed max-w-[68ch]">
                {backwardResult.summary}
              </p>

              {backwardResult.missingRequirements.length > 0 && (
                <div className="text-xs text-[#343A40] dark:text-[#CED4DA] pt-1">
                  <span className="font-semibold">Syarat yang belum terpenuhi: </span>
                  {backwardResult.missingRequirements.join(' · ')}
                </div>
              )}

              {backwardResult.status !== 'terbukti' && backwardResult.alternatives.length > 0 && (
                <div className="text-xs text-[#04061B] dark:text-[#E9ECEF] pt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                    Alternatif yang terbukti cocok:
                  </span>
                  {backwardResult.alternatives.map((alt) => (
                    <button
                      key={alt}
                      type="button"
                      onClick={() => onChangeGoalModel(alt)}
                      className="underline underline-offset-4 hover:text-[#FF7100] dark:hover:text-[#FF8D33] cursor-pointer"
                    >
                      {alt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2-Zone Layout: Condition Facts + Recursive Proof Tree */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* LEFT: Condition Facts */}
        <section
          aria-label="Fakta kondisi pengguna"
          className="xl:col-span-4 bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-6 space-y-5"
        >
          <div>
            <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
              Fakta Kondisi Anda
            </h2>
            <p className="text-xs text-[#495057] dark:text-[#ADB5BD] mt-0.5">
              Ubah fakta untuk melihat syarat mana yang membuat hipotesis terbukti atau gagal.
            </p>
          </div>

          <div className="space-y-4">
            {/* Bentuk Wajah */}
            <div>
              <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-2">
                Bentuk wajah
              </span>
              <div className="grid grid-cols-2 gap-2">
                {FACE_SHAPE_PRESETS.map((p) => {
                  const isActive = facts.bentuk_wajah === p.key;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setFaceShape(p.key)}
                      className={`flex items-center gap-2 py-2 px-3 text-xs font-medium rounded-none border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#8338EC] dark:border-[#B589FF] bg-[#8338EC]/10 dark:bg-[#8338EC]/20 text-[#04061B] dark:text-[#E9ECEF]'
                          : 'border-[#DEE2E6] dark:border-[#1E2654] bg-white dark:bg-[#0D1230] text-[#343A40] dark:text-[#CED4DA] hover:border-[#8338EC]/50 dark:hover:border-[#8338EC]/60'
                      }`}
                    >
                      <FaceShapeIcon shape={p.key} active={isActive} />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Jenis Rambut */}
            <div>
              <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                Jenis rambut
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                {(['lurus', 'ikal', 'keriting'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTexturePreset(t)}
                    className={`py-2 text-xs font-medium rounded-none capitalize transition-colors cursor-pointer ${
                      facts.jenis_rambut === t
                        ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                        : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Ketebalan */}
            <div>
              <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                Ketebalan rambut
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                {(['tipis', 'sedang', 'tebal'] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVolumePreset(v)}
                    className={`py-2 text-xs font-medium rounded-none capitalize transition-colors cursor-pointer ${
                      facts.ketebalan === v
                        ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                        : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Perawatan */}
            <div>
              <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                Kebiasaan menata rambut
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                {(
                  [
                    { id: 'praktis', label: 'Praktis' },
                    { id: 'sedang', label: 'Sedang' },
                    { id: 'styling', label: 'Styling' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMaintenancePreset(m.id)}
                    className={`py-2 text-xs font-medium rounded-none transition-colors cursor-pointer ${
                      facts.perawatan === m.id
                        ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                        : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Kepala Belakang */}
            <div>
              <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                Kepala bagian belakang
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                {(['rata', 'menonjol'] as BackHeadShape[]).map((bh) => (
                  <button
                    key={bh}
                    type="button"
                    onClick={() => setBackHead(bh)}
                    className={`py-2 text-xs font-medium rounded-none capitalize transition-colors cursor-pointer ${
                      facts.kepala_belakang === bh
                        ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                        : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                    }`}
                  >
                    {bh}
                  </button>
                ))}
              </div>
            </div>

            {/* Arah Tumbuh */}
            <div>
              <label
                htmlFor="backwardGrowthSelect"
                className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5"
              >
                Arah tumbuh rambut
              </label>
              <select
                id="backwardGrowthSelect"
                value={facts.arah_tumbuh}
                onChange={(e) => setGrowth(e.target.value as HairGrowthDirection)}
                className="w-full px-3 py-2 text-xs text-[#04061B] dark:text-[#E9ECEF] bg-[#E9ECEF] dark:bg-[#090D29] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100] transition-colors"
              >
                <option value="fleksibel">Fleksibel / Bebas</option>
                <option value="kedepan">Cenderung ke depan</option>
                <option value="kesamping">Cenderung ke samping</option>
                <option value="kebelakang">Cenderung ke belakang</option>
              </select>
            </div>
          </div>
        </section>

        {/* RIGHT: Goal Verification Tree */}
        <section aria-label="Pohon pembuktian mundur" className="xl:col-span-8 space-y-4">
          <div className="flex items-baseline justify-between gap-2 pb-1">
            <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
              Pohon Pembuktian Mundur (Goal → Sub-Goal → Fakta)
            </h2>
            <span className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">
              {selectedStyle?.fadeType ?? 'Panduan barber'}
            </span>
          </div>

          {backwardResult.ruleTraces.map((trace) => (
            <div
              key={trace.rule.code}
              className={`bg-white dark:bg-[#0D1230] border rounded-none overflow-hidden ${
                trace.allFulfilled
                  ? 'border-[#8338EC] dark:border-[#B589FF]'
                  : 'border-[#DEE2E6] dark:border-[#1E2654]'
              }`}
            >
              <div className="px-5 py-3.5 bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                    {trace.rule.code}
                  </span>
                  <span className="text-neutral-300 dark:text-[#495057]" aria-hidden="true">·</span>
                  <span className="text-[#495057] dark:text-[#ADB5BD]">
                    {trace.rule.source === 'wawancara' ? 'Aturan Wawancara' : 'Aturan Pendukung'}
                  </span>
                  <span className="text-neutral-300 dark:text-[#495057]" aria-hidden="true">·</span>
                  <span className="font-mono text-[#495057] dark:text-[#ADB5BD] tabular-nums">
                    {trace.fulfilledCount}/{trace.totalCount} premis terpenuhi
                  </span>
                </div>
                <div
                  className={`text-xs font-semibold ${
                    trace.allFulfilled
                      ? 'text-[#04061B] dark:text-[#E9ECEF]'
                      : 'text-[#495057] dark:text-[#ADB5BD]'
                  }`}
                >
                  {trace.allFulfilled ? 'Lulus Verifikasi' : 'Belum Lulus'}
                </div>
              </div>

              <div className="p-5 space-y-3 text-xs">
                <p className="text-[#495057] dark:text-[#ADB5BD]">{trace.rule.rationale}</p>

                <div className="space-y-2.5 pt-2.5 border-t border-[#DEE2E6] dark:border-[#1E2654]">
                  {trace.premises.map((p) => (
                    <div key={`${trace.rule.code}-${p.key}`} className="space-y-1.5">
                      <div className="flex items-start gap-2">
                        {p.fulfilled ? (
                          <CheckCircle2
                            className="w-4 h-4 text-[#04061B] dark:text-[#E9ECEF] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <div className="font-medium text-[#04061B] dark:text-[#E9ECEF]">
                            {p.label}
                          </div>
                          {!p.isDerivedGoal && !p.fulfilled && p.actualValueLabel && (
                            <div className="text-[11px] text-[#6C757D] dark:text-[#ADB5BD]">
                              Fakta saat ini: {p.actualValueLabel}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Sub-goal trace (rekursi Backward Chaining) */}
                      {p.subRuleTrace && (
                        <div className="pl-6 space-y-1 text-[11px] text-[#495057] dark:text-[#ADB5BD]">
                          <div className="flex items-center gap-1.5 text-[#6C757D] dark:text-[#ADB5BD]">
                            <CornerDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              Sub-goal diverifikasi lewat aturan{' '}
                              <span className="font-mono font-medium text-[#04061B] dark:text-[#E9ECEF]">
                                {p.subRuleTrace.code}
                              </span>
                            </span>
                          </div>
                          {p.subRuleTrace.conditions.map((sc) => (
                            <div key={sc.label} className="pl-5 flex items-center gap-1.5">
                              <span className="font-mono text-neutral-400 dark:text-[#6C757D]" aria-hidden="true">-</span>
                              <span
                                className={
                                  sc.fulfilled
                                    ? 'text-[#04061B] dark:text-[#E9ECEF]'
                                    : 'text-red-700 dark:text-red-400'
                                }
                              >
                                {sc.fulfilled ? 'Cocok' : 'Belum cocok'}:
                              </span>
                              <span className="text-[#04061B] dark:text-[#E9ECEF]">{sc.label}</span>
                              {!sc.fulfilled && sc.actualLabel && (
                                <span className="text-[#6C757D] dark:text-[#ADB5BD]">
                                  (saat ini: {sc.actualLabel})
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
