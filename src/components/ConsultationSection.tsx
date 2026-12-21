import { useState } from 'react';
import { Check, AlertTriangle, Download, History, RotateCcw, Save } from 'lucide-react';
import {
  BackHeadShape,
  FaceShapeKey,
  FuzzyInputs,
  FuzzyResult,
  HairGrowthDirection,
  LengthPreference,
  OccasionPreference,
} from '../types';
import {
  DEFAULT_INPUTS,
  FACE_SHAPE_PRESETS,
  formatRuleAntecedent,
  FUZZY_RULES,
  FUZZY_VARIABLES,
} from '../lib/fuzzyEngine';
import { FaceShapeIcon } from './FaceShapeIcon';
import { DefuzzificationChart, MembershipChart } from './FuzzyCharts';
import { StyleCardVisual } from './StyleCardVisual';
import { ForwardTracePanel } from './ForwardTracePanel';
import { ScrollReveal } from './ScrollReveal';

interface ConsultationSectionProps {
  inputs: FuzzyInputs;
  result: FuzzyResult;
  historyCount: number;
  onChangeInputs: (next: FuzzyInputs) => void;
  onSaveToHistory: (result: FuzzyResult) => void;
  onOpenHistory: () => void;
  onOpenBackward: () => void;
}

type ResultTab = 'rekomendasi' | 'forward' | 'fuzzifikasi' | 'defuzzifikasi';

const RECOMMENDATION_CARD_THEMES = [
  {
    card: 'bg-[#FFF3E8] border-[#FF7100]/50 dark:bg-[#271508] dark:border-[#FF7100]/60',
    accent: 'text-[#C24D00] dark:text-[#FF9540]',
    divider: 'border-[#F7D3B2] dark:border-[#4A2810]',
  },
  {
    card: 'bg-[#F3ECFE] border-[#8338EC]/42 dark:bg-[#1E1430] dark:border-[#8338EC]/55',
    accent: 'text-[#641FC4] dark:text-[#C199FF]',
    divider: 'border-[#DDC8FC] dark:border-[#362254]',
  },
  {
    card: 'bg-[#E9ECEF] border-[#04061B]/28 dark:bg-[#0D1230] dark:border-[#6C7BD9]/40',
    accent: 'text-[#04061B] dark:text-[#E9ECEF]',
    divider: 'border-[#CED4DA] dark:border-[#1E2654]',
  },
  {
    card: 'bg-[#E8F6F5] border-[#0F766E]/38 dark:bg-[#112423] dark:border-[#2DD4BF]/40',
    accent: 'text-[#0F766E] dark:text-[#5EEAD4]',
    divider: 'border-[#C1E4E1] dark:border-[#1E3D3B]',
  },
  {
    card: 'bg-[#FCEEF5] border-[#BE185D]/35 dark:bg-[#29131F] dark:border-[#F472B6]/40',
    accent: 'text-[#9D174D] dark:text-[#F9A8D4]',
    divider: 'border-[#F3CDE0] dark:border-[#4A2237]',
  },
  {
    card: 'bg-[#ECEFF9] border-[#4338CA]/35 dark:bg-[#151A2E] dark:border-[#818CF8]/40',
    accent: 'text-[#3730A3] dark:text-[#A5B4FC]',
    divider: 'border-[#CDD5F0] dark:border-[#273052]',
  },
] as const;

export function ConsultationSection({
  inputs,
  result,
  historyCount,
  onChangeInputs,
  onSaveToHistory,
  onOpenHistory,
  onOpenBackward,
}: ConsultationSectionProps) {
  const [activeTab, setActiveTab] = useState<ResultTab>('rekomendasi');
  const [savedNotice, setSavedNotice] = useState(false);

  const update = <K extends keyof FuzzyInputs>(key: K, value: FuzzyInputs[K]) => {
    setSavedNotice(false);
    onChangeInputs({ ...inputs, [key]: value });
  };

  const applyFacePreset = (shapeKey: FaceShapeKey) => {
    const preset = FACE_SHAPE_PRESETS.find((p) => p.key === shapeKey);
    if (!preset) return;
    setSavedNotice(false);
    onChangeInputs({
      ...inputs,
      faceShapeOverride: shapeKey,
      faceRatio: preset.faceRatio,
      jawSharpness: preset.jawSharpness,
    });
  };

  const handleSave = () => {
    onSaveToHistory(result);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    setSavedNotice(false);
    onChangeInputs(DEFAULT_INPUTS);
  };

  const handleExportJson = () => {
    const payload = {
      waktu: new Date().toISOString(),
      input: inputs,
      bentuk_wajah: result.faceShapeLabel,
      indeks_centroid: result.centroid,
      kategori_gaya: result.outputCategoryLabel,
      saran_gradasi: result.advisory.recommendedFade,
      peringatan_dihindari: result.advisory.avoidWarnings,
      catatan_kepala_dan_arah_tumbuh: result.advisory.headAndGrowthNotes,
      fuzzifikasi: result.fuzzification,
      aturan_aktif: result.activeRules.map((ar) => ({
        kode: ar.rule.code,
        sumber: ar.rule.source,
        kondisi: formatRuleAntecedent(ar.rule),
        output: ar.rule.output,
        alpha: ar.firingStrength,
      })),
      rekomendasi: result.recommendations.map((rec) => ({
        nama: rec.style.name,
        gradasi: rec.style.fadeType,
        panjang: rec.style.length,
        skor_kecocokan: rec.matchScore,
        alasan: rec.reasons,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analisis-rambutpakar-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const topRec = result.recommendations[0];

  return (
    <div className="space-y-8 pb-16 animate-editorial-in">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DEE2E6] dark:border-[#1E2654] pb-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#8338EC] dark:text-[#B589FF] mb-1">
            Data-Driven · Fakta ke Rekomendasi
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#04061B] dark:text-[#E9ECEF] tracking-tight">
            Forward Chaining &amp; Fuzzy
          </h1>
          <p className="text-sm text-[#495057] dark:text-[#ADB5BD] mt-1 max-w-[68ch]">
            Masukkan fakta bentuk wajah, jenis dan ketebalan rambut, bentuk kepala belakang,
            serta arah tumbuh. Sistem menalar maju untuk menemukan model potongan pria terbaik.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#343A40] dark:text-[#CED4DA] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none hover:bg-[#E9ECEF] dark:hover:bg-[#151C42] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            Riwayat ({historyCount})
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#343A40] dark:text-[#CED4DA] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none hover:bg-[#E9ECEF] dark:hover:bg-[#151C42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#343A40] dark:text-[#CED4DA] bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none hover:bg-[#E9ECEF] dark:hover:bg-[#151C42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Unduh JSON
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#04061B] bg-[#FF7100] hover:bg-[#FB5607] hover:text-white rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {savedNotice ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Tersimpan
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                Simpan Riwayat
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* LEFT ZONE: Controls Deck */}
        <section
          aria-label="Parameter input sistem fuzzy"
          className="xl:col-span-5 bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-6 space-y-6"
        >
          {/* Identity & Forward Scope Note */}
          <div className="space-y-3.5">
            <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
              1. Identitas Konsultasi
            </h2>
            <div>
              <label htmlFor="userNameInput" className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                Nama pengguna (opsional untuk riwayat)
              </label>
              <input
                id="userNameInput"
                type="text"
                value={inputs.userName}
                onChange={(e) => update('userName', e.target.value)}
                placeholder="Contoh: Raka / Dimas"
                className="w-full px-3 py-2 text-sm text-[#04061B] dark:text-[#E9ECEF] bg-[#E9ECEF] dark:bg-[#090D29] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100] focus:bg-white dark:focus:bg-[#0D1230] transition-colors"
              />
            </div>

            <p className="text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed">
              Punya satu model incaran tertentu? Uji kecocokannya lewat{' '}
              <button
                type="button"
                onClick={onOpenBackward}
                className="font-medium text-[#04061B] dark:text-[#E9ECEF] underline underline-offset-4 hover:opacity-80 cursor-pointer"
              >
                menu Backward
              </button>
              .
            </p>
          </div>

          <hr className="border-[#DEE2E6] dark:border-[#1E2654]" />

          {/* Face Shape Selector (4 Interview-Validated Shapes) */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">2. Bentuk Wajah</h2>
              <button
                type="button"
                onClick={() => update('faceShapeOverride', null)}
                className={`text-xs font-medium transition-colors cursor-pointer ${
                  inputs.faceShapeOverride === null
                    ? 'text-[#04061B] dark:text-[#E9ECEF] underline underline-offset-4'
                    : 'text-[#6C757D] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                }`}
              >
                Deteksi otomatis
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {FACE_SHAPE_PRESETS.map((preset) => {
                const isSelected = result.detectedFaceShape === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => applyFacePreset(preset.key)}
                    className={`flex flex-col items-center text-center p-3 rounded-none border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#8338EC] dark:border-[#B589FF] bg-[#8338EC]/10 dark:bg-[#8338EC]/20 text-[#04061B] dark:text-[#E9ECEF]'
                        : 'border-[#DEE2E6] dark:border-[#1E2654] bg-white dark:bg-[#0D1230] text-[#343A40] dark:text-[#CED4DA] hover:border-[#8338EC]/50 dark:hover:border-[#8338EC]/60'
                    }`}
                  >
                    <FaceShapeIcon shape={preset.key} active={isSelected} />
                    <span className="text-xs font-semibold mt-1.5">{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <div className="flex items-baseline justify-between text-xs mb-1.5">
                  <label htmlFor="faceRatio" className="font-medium text-[#343A40] dark:text-[#CED4DA]">
                    Rasio panjang–lebar wajah
                  </label>
                  <span className="font-mono text-[#04061B] dark:text-[#E9ECEF] tabular-nums">
                    {inputs.faceRatio.toFixed(2)} rasio
                  </span>
                </div>
                <input
                  id="faceRatio"
                  type="range"
                  min={1.0}
                  max={1.8}
                  step={0.01}
                  value={inputs.faceRatio}
                  onChange={(e) =>
                    onChangeInputs({
                      ...inputs,
                      faceShapeOverride: null,
                      faceRatio: parseFloat(e.target.value),
                    })
                  }
                  className="fuzzy-slider"
                />
                <div className="flex justify-between text-[11px] text-neutral-400 dark:text-[#6C757D] mt-1">
                  <span>1.00 Lebar</span>
                  <span>1.38 Oval</span>
                  <span>1.80 Lonjong</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs mb-1.5">
                  <label htmlFor="jawSharpness" className="font-medium text-[#343A40] dark:text-[#CED4DA]">
                    Ketegasan garis rahang & dahi
                  </label>
                  <span className="font-mono text-[#04061B] dark:text-[#E9ECEF] tabular-nums">
                    {inputs.jawSharpness.toFixed(1)} / 10
                  </span>
                </div>
                <input
                  id="jawSharpness"
                  type="range"
                  min={0}
                  max={10}
                  step={0.1}
                  value={inputs.jawSharpness}
                  onChange={(e) =>
                    onChangeInputs({
                      ...inputs,
                      faceShapeOverride: null,
                      jawSharpness: parseFloat(e.target.value),
                    })
                  }
                  className="fuzzy-slider"
                />
                <div className="flex justify-between text-[11px] text-neutral-400 dark:text-[#6C757D] mt-1">
                  <span>0 Lembut</span>
                  <span>5 Sedang</span>
                  <span>10 Tegas (Persegi)</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[#DEE2E6] dark:border-[#1E2654]" />

          {/* Hair Texture, Volume, Head Shape & Growth */}
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
              3. Jenis Rambut & Bentuk Kepala
            </h2>

            <div>
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <label htmlFor="hairTexture" className="font-medium text-[#343A40] dark:text-[#CED4DA]">
                  Jenis / pola rambut
                </label>
                <span className="font-mono text-[#04061B] dark:text-[#E9ECEF] tabular-nums">
                  {inputs.hairTexture.toFixed(1)} / 10
                </span>
              </div>
              <input
                id="hairTexture"
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={inputs.hairTexture}
                onChange={(e) => update('hairTexture', parseFloat(e.target.value))}
                className="fuzzy-slider"
              />
              <div className="flex justify-between text-[11px] text-neutral-400 dark:text-[#6C757D] mt-1">
                <span>0 Lurus</span>
                <span>5 Ikal</span>
                <span>10 Keriting</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <label htmlFor="hairVolume" className="font-medium text-[#343A40] dark:text-[#CED4DA]">
                  Ketebalan / volume rambut
                </label>
                <span className="font-mono text-[#04061B] dark:text-[#E9ECEF] tabular-nums">
                  {inputs.hairVolume.toFixed(1)} / 10
                </span>
              </div>
              <input
                id="hairVolume"
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={inputs.hairVolume}
                onChange={(e) => update('hairVolume', parseFloat(e.target.value))}
                className="fuzzy-slider"
              />
              <div className="flex justify-between text-[11px] text-neutral-400 dark:text-[#6C757D] mt-1">
                <span>0 Tipis</span>
                <span>5 Sedang</span>
                <span>10 Tebal</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                  Kepala bagian belakang
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                  {(['rata', 'menonjol'] as BackHeadShape[]).map((bh) => (
                    <button
                      key={bh}
                      type="button"
                      onClick={() => update('backHeadShape', bh)}
                      className={`py-1.5 text-xs font-medium rounded-none transition-colors capitalize cursor-pointer ${
                        inputs.backHeadShape === bh
                          ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                          : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                      }`}
                    >
                      {bh}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="hairGrowth" className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                  Arah tumbuh rambut
                </label>
                <select
                  id="hairGrowth"
                  value={inputs.hairGrowth}
                  onChange={(e) => update('hairGrowth', e.target.value as HairGrowthDirection)}
                  className="w-full px-3 py-1.5 text-xs text-[#04061B] dark:text-[#E9ECEF] bg-[#E9ECEF] dark:bg-[#090D29] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none focus:outline-none focus:border-[#8338EC] dark:focus:border-[#FF7100] focus:bg-white dark:focus:bg-[#0D1230] transition-colors"
                >
                  <option value="fleksibel">Fleksibel / Bebas</option>
                  <option value="kedepan">Cenderung ke depan</option>
                  <option value="kesamping">Cenderung ke samping</option>
                  <option value="kebelakang">Cenderung ke belakang</option>
                </select>
              </div>
            </div>
          </div>

          <hr className="border-[#DEE2E6] dark:border-[#1E2654]" />

          {/* User Preference */}
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
              4. Kebiasaan Penataan & Preferensi
            </h2>

            <div>
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <label htmlFor="maintenance" className="font-medium text-[#343A40] dark:text-[#CED4DA]">
                  Kerajinan menata rambut harian
                </label>
                <span className="font-mono text-[#04061B] dark:text-[#E9ECEF] tabular-nums">
                  {inputs.maintenance.toFixed(1)} / 10
                </span>
              </div>
              <input
                id="maintenance"
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={inputs.maintenance}
                onChange={(e) => update('maintenance', parseFloat(e.target.value))}
                className="fuzzy-slider"
              />
              <div className="flex justify-between text-[11px] text-neutral-400 dark:text-[#6C757D] mt-1">
                <span>0 Praktis (tanpa produk)</span>
                <span>5 Sedang</span>
                <span>10 Rajin pomade/powder</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                  Preferensi panjang
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                  {(['pendek', 'sedang', 'panjang'] as LengthPreference[]).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => update('lengthPref', len)}
                      className={`py-1.5 text-xs font-medium rounded-none transition-colors capitalize cursor-pointer ${
                        inputs.lengthPref === len
                          ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                          : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#343A40] dark:text-[#CED4DA] mb-1.5">
                  Suasana utama
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none">
                  {(['kasual', 'serbaguna', 'formal'] as OccasionPreference[]).map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => update('occasionPref', occ)}
                      className={`py-1.5 text-xs font-medium rounded-none transition-colors capitalize cursor-pointer ${
                        inputs.occasionPref === occ
                          ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                          : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT ZONE: Live Output & Transparency */}
        <section aria-label="Hasil rekomendasi dan perhitungan fuzzy" className="xl:col-span-7 space-y-6">
          {/* Summary Strip */}
          <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DEE2E6] dark:divide-[#1E2654]">
              <div className="p-5">
                <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">Bentuk wajah</div>
                <div className="text-xl font-semibold text-[#04061B] dark:text-[#E9ECEF] mt-1">
                  {result.faceShapeLabel}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">Indeks centroid (z*)</div>
                <div className="text-xl font-semibold text-[#04061B] dark:text-[#E9ECEF] font-mono tabular-nums mt-1">
                  {result.centroid.toFixed(2)}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">Aturan aktif</div>
                <div className="text-xl font-semibold text-[#04061B] dark:text-[#E9ECEF] font-mono tabular-nums mt-1">
                  {result.activeRules.length} / {FUZZY_RULES.length}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-[#6C757D] dark:text-[#ADB5BD]">Skor utama</div>
                <div className="text-xl font-semibold text-[#04061B] dark:text-[#E9ECEF] font-mono tabular-nums mt-1">
                  {topRec ? `${topRec.matchScore}%` : '-'}
                </div>
              </div>
            </div>
            <div className="px-5 py-3.5 bg-[#E9ECEF] dark:bg-[#090D29] border-t border-[#DEE2E6] dark:border-[#1E2654] text-sm text-[#343A40] dark:text-[#CED4DA] space-y-1">
              <div>
                <span className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">{result.outputCategoryLabel}</span>
                <span className="mx-2 text-neutral-400 dark:text-[#6C757D]" aria-hidden="true">·</span>
                <span>{result.outputExplanation}</span>
              </div>
              <div className="text-xs text-[#04061B] dark:text-[#E9ECEF]">
                Rekomendasi gradasi samping: <span className="font-medium">{result.advisory.recommendedFade}</span>
              </div>
            </div>
          </div>

          {/* Barber Warnings & Head/Growth Notes */}
          {(result.advisory.avoidWarnings.length > 0 || result.advisory.headAndGrowthNotes.length > 0) && (
            <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-5 space-y-3">
              {result.advisory.avoidWarnings.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C84305] dark:text-[#FF8C55]">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    Hal yang sebaiknya dihindari (catatan wawancara barber)
                  </div>
                  <ul className="space-y-1 text-xs text-[#343A40] dark:text-[#CED4DA] leading-relaxed">
                    {result.advisory.avoidWarnings.map((w) => (
                      <li key={w} className="flex items-baseline gap-2">
                        <span className="text-[#FB5607] dark:text-[#FF8C55] font-mono" aria-hidden="true">-</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.advisory.headAndGrowthNotes.length > 0 && (
                <div className={`space-y-1 text-xs text-[#495057] dark:text-[#ADB5BD] leading-relaxed ${result.advisory.avoidWarnings.length > 0 ? 'pt-3 border-t border-[#DEE2E6] dark:border-[#1E2654]' : ''}`}>
                  {result.advisory.headAndGrowthNotes.map((n) => (
                    <div key={n} className="flex items-baseline gap-2">
                      <span className="text-[#04061B] dark:text-[#E9ECEF] font-mono" aria-hidden="true">-</span>
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Workspace Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E9ECEF] dark:bg-[#151C42] rounded-none w-fit">
            {(
              [
                { id: 'rekomendasi', label: 'Hasil Rekomendasi' },
                { id: 'forward', label: 'Jejak Forward' },
                { id: 'fuzzifikasi', label: 'Kurva Fuzzifikasi' },
                { id: 'defuzzifikasi', label: 'Aturan & Defuzzifikasi' },
              ] as Array<{ id: ResultTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#0D1230] text-[#04061B] dark:text-[#E9ECEF] shadow-xs'
                    : 'text-[#495057] dark:text-[#ADB5BD] hover:text-[#04061B] dark:hover:text-[#E9ECEF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB: Pure Forward Chaining Trace */}
          {activeTab === 'forward' && (
            <ForwardTracePanel inputs={inputs} detectedFaceShape={result.detectedFaceShape} />
          )}

          {/* TAB 1: Ranked Recommendations */}
          {activeTab === 'rekomendasi' && (
            <div className="space-y-4">
              {result.recommendations.map((rec, idx) => {
                const theme = RECOMMENDATION_CARD_THEMES[idx % RECOMMENDATION_CARD_THEMES.length];
                return (
                <ScrollReveal key={rec.style.id} delay={Math.min(idx * 55, 220)}>
                <article
                  className={`group border rounded-none overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors ${theme.card}`}
                >
                  <div className="md:col-span-4">
                    <StyleCardVisual style={rec.style} aspectClass="aspect-[4/3] md:aspect-auto md:h-full" />
                  </div>
                  <div className="md:col-span-8 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-xs text-[#495057] dark:text-[#ADB5BD]">
                            <span className={`font-semibold ${theme.accent}`}>Peringkat {idx + 1}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            {rec.style.fadeType}
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="capitalize">{rec.style.length}</span>
                          </div>
                          <h3 className="text-lg font-extrabold text-[#04061B] dark:text-[#E9ECEF] mt-1">
                            {rec.style.name}
                          </h3>
                        </div>
                        <div className="text-right shrink-0">
                          <div className={`text-2xl font-bold font-mono tabular-nums ${theme.accent}`}>
                            {rec.matchScore}%
                          </div>
                          <div className="text-[11px] text-[#495057] dark:text-[#ADB5BD]">kesesuaian</div>
                        </div>
                      </div>

                      <p className="text-sm text-[#343A40] dark:text-[#CED4DA] leading-relaxed mt-2">
                        {rec.style.summary}
                      </p>

                      {rec.reasons.length > 0 && (
                        <div className="mt-3 text-xs text-[#04061B] dark:text-[#E9ECEF] space-y-1">
                          {rec.reasons.map((reason) => (
                            <div key={reason} className="flex items-baseline gap-2">
                              <span className={`font-mono font-bold ${theme.accent}`} aria-hidden="true">-</span>
                              <span>{reason}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={`pt-3 border-t grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#343A40] dark:text-[#CED4DA] ${theme.divider}`}>
                      <div>
                        <span className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">Arahan potong: </span>
                        {rec.style.barberNote}
                      </div>
                      <div>
                        <span className="font-semibold text-[#04061B] dark:text-[#E9ECEF]">Tips penataan: </span>
                        {rec.style.stylingTip}
                      </div>
                    </div>

                    {/* Alignment Breakdown */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-[#495057] dark:text-[#ADB5BD] tabular-nums">
                      <span>Centroid {rec.centroidAlignment}%</span>
                      <span aria-hidden="true">·</span>
                      <span>Wajah {rec.faceAlignment}%</span>
                      <span aria-hidden="true">·</span>
                      <span>Rambut {rec.textureAlignment}%</span>
                      <span aria-hidden="true">·</span>
                      <span>Preferensi {rec.preferenceAlignment}%</span>
                      {rec.relatedRuleCodes.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className={`font-semibold ${theme.accent}`}>Rule {rec.relatedRuleCodes.join(', ')}</span>
                        </>
                      )}
                    </div>
                  </div>
                </article>
                </ScrollReveal>
                );
              })}
            </div>
          )}

          {/* TAB 2: Fuzzification Charts */}
          {activeTab === 'fuzzifikasi' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(
                  [
                    ['faceRatio', inputs.faceRatio],
                    ['jawSharpness', inputs.jawSharpness],
                    ['hairTexture', inputs.hairTexture],
                    ['hairVolume', inputs.hairVolume],
                    ['maintenance', inputs.maintenance],
                  ] as const
                ).map(([varId, val]) => (
                  <div
                    key={varId}
                    className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-5"
                  >
                    <MembershipChart
                      variable={FUZZY_VARIABLES[varId]}
                      currentValue={val}
                      compact
                    />
                  </div>
                ))}
              </div>

              <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] text-xs text-[#495057] dark:text-[#ADB5BD]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Variabel Input</th>
                      <th className="py-3 px-4 font-semibold text-right">Nilai Tegas</th>
                      <th className="py-3 px-4 font-semibold">Derajat Keanggotaan μ(x)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DEE2E6] dark:divide-[#1E2654] text-xs">
                    {(
                      [
                        ['faceRatio', inputs.faceRatio],
                        ['jawSharpness', inputs.jawSharpness],
                        ['hairTexture', inputs.hairTexture],
                        ['hairVolume', inputs.hairVolume],
                        ['maintenance', inputs.maintenance],
                      ] as const
                    ).map(([varId, val]) => (
                      <tr key={varId}>
                        <td className="py-3 px-4 font-medium text-[#04061B] dark:text-[#E9ECEF]">
                          {FUZZY_VARIABLES[varId].name}
                        </td>
                        <td className="py-3 px-4 font-mono text-right tabular-nums text-[#04061B] dark:text-[#E9ECEF]">
                          {varId === 'faceRatio' ? val.toFixed(2) : val.toFixed(1)}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-[#343A40] dark:text-[#CED4DA]">
                          {Object.entries(result.fuzzification[varId])
                            .map(([term, mu]) => `${term}: ${mu.toFixed(2)}`)
                            .join('  ·  ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: Rules & Defuzzification */}
          {activeTab === 'defuzzifikasi' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                    Kurva Agregasi & Defuzzifikasi Centroid
                  </h3>
                  <span className="font-mono text-xs text-[#495057] dark:text-[#ADB5BD] tabular-nums">
                    Minimalis {result.outputStrengths.minimalis.toFixed(2)} · Seimbang{' '}
                    {result.outputStrengths.seimbang.toFixed(2)} · Dinamis{' '}
                    {result.outputStrengths.dinamis.toFixed(2)}
                  </span>
                </div>

                <DefuzzificationChart curve={result.curve} centroid={result.centroid} />

                <div className="pt-4 border-t border-[#DEE2E6] dark:border-[#1E2654] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-[#6C757D] dark:text-[#ADB5BD]">Pembilang (Σ z · μ(z))</div>
                    <div className="font-mono text-sm font-medium text-[#04061B] dark:text-[#E9ECEF] tabular-nums mt-0.5">
                      {result.numeratorSum.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#6C757D] dark:text-[#ADB5BD]">Penyebut (Σ μ(z))</div>
                    <div className="font-mono text-sm font-medium text-[#04061B] dark:text-[#E9ECEF] tabular-nums mt-0.5">
                      {result.denominatorSum.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#6C757D] dark:text-[#ADB5BD]">Hasil akhir (z* = Σ z·μ / Σ μ)</div>
                    <div className="font-mono text-sm font-semibold text-[#04061B] dark:text-[#E9ECEF] tabular-nums mt-0.5">
                      {result.centroid.toFixed(2)} ({result.outputCategoryLabel})
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0D1230] border border-[#DEE2E6] dark:border-[#1E2654] rounded-none overflow-hidden">
                <div className="px-5 py-4 border-b border-[#DEE2E6] dark:border-[#1E2654] flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#04061B] dark:text-[#E9ECEF]">
                    Aturan Aktif (α-predikat &gt; 0)
                  </h3>
                  <span className="text-xs text-[#6C757D] dark:text-[#ADB5BD] tabular-nums">
                    {result.activeRules.length} aturan terpicu
                  </span>
                </div>

                {result.activeRules.length === 0 ? (
                  <div className="p-6 text-sm text-[#495057] dark:text-[#ADB5BD]">
                    Tidak ada aturan yang aktif untuk kombinasi nilai saat ini. Geser parameter untuk memicu aturan fuzzy.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#E9ECEF] dark:bg-[#090D29] border-b border-[#DEE2E6] dark:border-[#1E2654] text-[#495057] dark:text-[#ADB5BD]">
                        <tr>
                          <th className="py-3 px-4 font-semibold">Kode</th>
                          <th className="py-3 px-4 font-semibold">Sumber</th>
                          <th className="py-3 px-4 font-semibold">Premis (Operator MIN)</th>
                          <th className="py-3 px-4 font-semibold">Output</th>
                          <th className="py-3 px-4 font-semibold text-right">α-predikat</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DEE2E6] dark:divide-[#1E2654]">
                        {result.activeRules.map((ar) => (
                          <tr key={ar.rule.id} className="hover:bg-[#E9ECEF] dark:hover:bg-[#151C42]">
                            <td className="py-3 px-4 font-mono font-medium text-[#04061B] dark:text-[#E9ECEF] whitespace-nowrap">
                              {ar.rule.code}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap text-[#495057] dark:text-[#ADB5BD]">
                              {ar.rule.source === 'wawancara' ? (
                                <span className="font-medium text-[#04061B] dark:text-[#E9ECEF]">Wawancara</span>
                              ) : (
                                'Pendukung'
                              )}
                            </td>
                            <td className="py-3 px-4 text-[#343A40] dark:text-[#CED4DA]">
                              <div className="font-medium text-[#04061B] dark:text-[#E9ECEF]">
                                IF {formatRuleAntecedent(ar.rule)}
                              </div>
                              <div className="font-mono text-[11px] text-[#6C757D] dark:text-[#ADB5BD] mt-0.5 tabular-nums">
                                min(
                                {ar.premiseDegrees
                                  .map((p) => `${p.variable} ${p.term}: ${p.mu.toFixed(2)}`)
                                  .join(', ')}
                                )
                              </div>
                            </td>
                            <td className="py-3 px-4 capitalize text-[#04061B] dark:text-[#E9ECEF] whitespace-nowrap">
                              {ar.rule.output}
                            </td>
                            <td className="py-3 px-4 font-mono font-semibold text-right text-[#04061B] dark:text-[#E9ECEF] tabular-nums whitespace-nowrap">
                              {ar.firingStrength.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
