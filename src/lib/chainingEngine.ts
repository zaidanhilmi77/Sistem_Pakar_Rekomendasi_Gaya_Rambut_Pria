import { BackHeadShape, FaceShapeKey, FuzzyInputs, HairGrowthDirection } from '../types';
import { FACE_SHAPE_LABELS } from './fuzzyEngine';

export interface FactSet {
  bentuk_wajah: FaceShapeKey;
  jenis_rambut: 'lurus' | 'ikal' | 'keriting';
  ketebalan: 'tipis' | 'sedang' | 'tebal';
  perawatan: 'praktis' | 'sedang' | 'styling';
  kepala_belakang: BackHeadShape;
  arah_tumbuh: HairGrowthDirection;
}

export const FACT_LABELS: Record<keyof FactSet, string> = {
  bentuk_wajah: 'Bentuk Wajah',
  jenis_rambut: 'Jenis Rambut',
  ketebalan: 'Ketebalan',
  perawatan: 'Kebiasaan Tata',
  kepala_belakang: 'Kepala Belakang',
  arah_tumbuh: 'Arah Tumbuh',
};

export const FACT_VALUE_LABELS: Record<string, string> = {
  oval: 'Oval',
  bulat: 'Bulat',
  persegi: 'Persegi',
  lonjong: 'Lonjong',
  lurus: 'Lurus',
  ikal: 'Ikal / Bergelombang',
  keriting: 'Keriting',
  tipis: 'Tipis',
  sedang: 'Sedang',
  tebal: 'Tebal',
  praktis: 'Praktis',
  styling: 'Rajin Styling',
  rata: 'Rata',
  menonjol: 'Menonjol',
  fleksibel: 'Fleksibel',
  kedepan: 'Ke Depan',
  kesamping: 'Ke Samping',
  kebelakang: 'Ke Belakang',
};

export interface ChainingRule {
  code: string;
  source: 'wawancara' | 'pendukung';
  confidence?: number;
  conditions: Record<string, string>; // bisa berupa fakta awal maupun fakta antara
  concludes: {
    key: 'gradasi' | 'strategi' | 'pantangan' | 'model';
    value: string;
  };
  rationale: string;
}

// Basis aturan produksi IF-THEN (termasuk fakta antara untuk chaining bertingkat)
export const CHAINING_RULES: ChainingRule[] = [
  // Aturan Pembentukan Fakta Antara (Gradasi & Strategi)
  {
    code: 'FC-G1',
    source: 'wawancara',
    confidence: 0.8,
    conditions: { bentuk_wajah: 'bulat', jenis_rambut: 'lurus' },
    concludes: { key: 'gradasi', value: 'taper_rapi' },
    rationale: 'Wajah bulat dengan rambut lurus memerlukan samping taper rapi, jangan terlalu tipis (W01).',
  },
  {
    code: 'FC-G2',
    source: 'wawancara',
    conditions: { bentuk_wajah: 'bulat', ketebalan: 'tebal' },
    concludes: { key: 'strategi', value: 'kurangi_bulk' },
    rationale: 'Wajah bulat berambut tebal wajib mengurangi volume (bulk) atas & samping (W02).',
  },
  {
    code: 'FC-G3',
    source: 'wawancara',
    conditions: { bentuk_wajah: 'persegi' },
    concludes: { key: 'gradasi', value: 'taper_tidak_tipis' },
    rationale: 'Wajah persegi hindari sisi terlalu tipis supaya tidak terlihat botak (W03).',
  },
  {
    code: 'FC-G4',
    source: 'wawancara',
    conditions: { bentuk_wajah: 'lonjong' },
    concludes: { key: 'strategi', value: 'tambah_poni_volume' },
    rationale: 'Wajah lonjong disarankan memakai poni atau volume seimbang, hindari potongan terlalu tinggi (W04).',
  },
  {
    code: 'FC-G5',
    source: 'wawancara',
    conditions: { ketebalan: 'tipis' },
    concludes: { key: 'strategi', value: 'jaga_ketebalan_penuh' },
    rationale: 'Rambut tipis harus menghindari penipisan agresif agar kulit kepala tidak terlihat tembus (W06).',
  },
  {
    code: 'FC-G6',
    source: 'wawancara',
    confidence: 0.75,
    conditions: { perawatan: 'sedang' },
    concludes: { key: 'gradasi', value: 'taper_serbaguna' },
    rationale: 'Model taper dengan atas medium paling fleksibel untuk semua bentuk wajah (W07).',
  },
  {
    code: 'FC-G7',
    source: 'pendukung',
    conditions: { jenis_rambut: 'keriting' },
    concludes: { key: 'gradasi', value: 'low_taper_terkontrol' },
    rationale: 'Rambut keriting membutuhkan taper bersih agar volume samping tetap rapi dan terkendali.',
  },
  {
    code: 'FC-G8',
    source: 'pendukung',
    conditions: { kepala_belakang: 'rata' },
    concludes: { key: 'strategi', value: 'layer_belakang_berdimensi' },
    rationale: 'Kepala belakang rata lebih proporsional jika diberi sedikit ketebalan atau layer di belakang.',
  },

  // Aturan Kesimpulan Akhir (Model Rambut Pria) — beberapa memanfaatkan fakta antara!
  {
    code: 'FC-M1',
    source: 'wawancara',
    confidence: 0.75,
    conditions: { gradasi: 'taper_serbaguna' },
    concludes: { key: 'model', value: 'Taper Medium Serbaguna' },
    rationale: 'Taper medium (0,5–1,5) dengan atas medium cocok untuk hampir semua bentuk wajah (W07).',
  },
  {
    code: 'FC-M2',
    source: 'wawancara',
    confidence: 0.8,
    conditions: { gradasi: 'taper_rapi', perawatan: 'praktis' },
    concludes: { key: 'model', value: 'French Crop / Textured Crop' },
    rationale: 'Wajah bulat lurus berpola praktis cocok French crop dengan taper rapi (W01).',
  },
  {
    code: 'FC-M3',
    source: 'wawancara',
    conditions: { strategi: 'kurangi_bulk' },
    concludes: { key: 'model', value: 'Textured Layered Top (Kurangi Bulk)' },
    rationale: 'Fokus pengurangan massa rambut di atas dan samping dengan gradasi halus (W02).',
  },
  {
    code: 'FC-M4',
    source: 'wawancara',
    conditions: { gradasi: 'taper_tidak_tipis' },
    concludes: { key: 'model', value: 'Classic Crew Cut' },
    rationale: 'Crew cut menjaga siluet wajah persegi tetap tegas tanpa tampak botak (W03).',
  },
  {
    code: 'FC-M5',
    source: 'wawancara',
    conditions: { strategi: 'tambah_poni_volume', ketebalan: 'sedang' },
    concludes: { key: 'model', value: 'Korean Two-Block' },
    rationale: 'Two block memberi poni jatuh dan volume atas seimbang untuk wajah lonjong (W04).',
  },
  {
    code: 'FC-M6',
    source: 'wawancara',
    conditions: { strategi: 'tambah_poni_volume', ketebalan: 'tipis' },
    concludes: { key: 'model', value: 'Medium Crop Taper' },
    rationale: 'Medium crop tanpa fade tinggi membuat wajah lonjong berambut tipis tampak penuh (W05).',
  },
  {
    code: 'FC-M7',
    source: 'wawancara',
    conditions: { strategi: 'jaga_ketebalan_penuh', bentuk_wajah: 'oval' },
    concludes: { key: 'model', value: 'Medium Crop Taper' },
    rationale: 'Menjaga volume poni dan menghindari penipisan berlebih pada rambut tipis (W06).',
  },
  {
    code: 'FC-M8',
    source: 'pendukung',
    conditions: { jenis_rambut: 'ikal', perawatan: 'praktis' },
    concludes: { key: 'model', value: 'Modern Mullet' },
    rationale: 'Modern mullet sangat diminati, sederhana bagi barber, dan mudah ditata pada rambut ikal.',
  },
  {
    code: 'FC-M9',
    source: 'pendukung',
    conditions: { strategi: 'layer_belakang_berdimensi', ketebalan: 'sedang' },
    concludes: { key: 'model', value: 'Modern Mullet' },
    rationale: 'Bagian belakang berlayer pada mullet membantu menyeimbangkan kepala belakang rata.',
  },
  {
    code: 'FC-M10',
    source: 'pendukung',
    conditions: { gradasi: 'low_taper_terkontrol' },
    concludes: { key: 'model', value: 'Defined Curly Taper' },
    rationale: 'Sisi taper rendah menjaga rambut keriting tetap simetris dan mudah dikontrol.',
  },
  {
    code: 'FC-M11',
    source: 'pendukung',
    conditions: { bentuk_wajah: 'oval', perawatan: 'styling' },
    concludes: { key: 'model', value: 'Modern Taper Quiff' },
    rationale: 'Wajah oval yang rajin menata rambut cocok mengangkat volume quiff modern.',
  },
  {
    code: 'FC-M12',
    source: 'pendukung',
    conditions: { arah_tumbuh: 'kesamping', jenis_rambut: 'lurus' },
    concludes: { key: 'model', value: 'Classic Side Part' },
    rationale: 'Belahan samping klasik jatuh presisi mengikuti arah tumbuh ke samping pada rambut lurus.',
  },
  {
    code: 'FC-M13',
    source: 'pendukung',
    conditions: { arah_tumbuh: 'kebelakang', perawatan: 'styling', ketebalan: 'tebal' },
    concludes: { key: 'model', value: 'Textured Slick Back' },
    rationale: 'Slick back paling optimal saat arah tumbuh ke belakang, rambut tebal, dan rajin styling.',
  },
  {
    code: 'FC-M14',
    source: 'pendukung',
    conditions: { bentuk_wajah: 'bulat', perawatan: 'styling', ketebalan: 'sedang' },
    concludes: { key: 'model', value: 'Modern Taper Quiff' },
    rationale: 'Tinggi depan pada quiff membantu memanjangkan proporsi visual wajah bulat.',
  },
  {
    code: 'FC-M15',
    source: 'pendukung',
    conditions: { bentuk_wajah: 'persegi', perawatan: 'styling', arah_tumbuh: 'kebelakang' },
    concludes: { key: 'model', value: 'Undercut Klasik' },
    rationale: 'Kontras rapi samping pendek dan atas panjang menonjolkan rahang persegi.',
  },
  {
    code: 'FC-M16',
    source: 'pendukung',
    conditions: { strategi: 'kurangi_bulk', jenis_rambut: 'keriting' },
    concludes: { key: 'model', value: 'Defined Curly Taper' },
    rationale: 'Pengurangan bulk dipadu taper rendah mencegah rambut keriting tebal melebar di samping.',
  },
];

export const CHAINING_GOAL_MODELS = Array.from(
  new Set(CHAINING_RULES.filter((r) => r.concludes.key === 'model').map((r) => r.concludes.value))
);

export function extractFactsFromInputs(
  inputs: FuzzyInputs,
  detectedFaceShape: FaceShapeKey
): FactSet {
  const jenis_rambut: FactSet['jenis_rambut'] =
    inputs.hairTexture <= 3.5 ? 'lurus' : inputs.hairTexture >= 6.8 ? 'keriting' : 'ikal';
  const ketebalan: FactSet['ketebalan'] =
    inputs.hairVolume <= 3.5 ? 'tipis' : inputs.hairVolume >= 6.8 ? 'tebal' : 'sedang';
  const perawatan: FactSet['perawatan'] =
    inputs.maintenance <= 3.5 ? 'praktis' : inputs.maintenance >= 6.8 ? 'styling' : 'sedang';

  return {
    bentuk_wajah: detectedFaceShape,
    jenis_rambut,
    ketebalan,
    perawatan,
    kepala_belakang: inputs.backHeadShape,
    arah_tumbuh: inputs.hairGrowth,
  };
}

export interface ForwardStep {
  iteration: number;
  rule: ChainingRule;
  matchedPremises: Array<{ key: string; value: string; isDerived: boolean }>;
  addedFact: { key: string; value: string };
}

export interface ForwardChainingResult {
  initialFacts: FactSet;
  steps: ForwardStep[];
  derivedIntermediate: Array<{ key: string; value: string; ruleCode: string; rationale: string }>;
  concludedModels: Array<{
    model: string;
    ruleCodes: string[];
    source: 'wawancara' | 'pendukung';
    confidence?: number;
    rationales: string[];
  }>;
  firedCount: number;
}

const DERIVED_LABELS: Record<string, string> = {
  taper_rapi: 'Gunakan gradasi taper rapi (tidak terlalu tipis)',
  taper_tidak_tipis: 'Gunakan taper sedang (hindari skin tinggi/botak)',
  taper_serbaguna: 'Gunakan taper halus serbaguna (0,5–1,5)',
  low_taper_terkontrol: 'Gunakan low taper terkontrol untuk rambut ikal/keriting',
  kurangi_bulk: 'Kurangi volume/bulk di area atas & samping',
  tambah_poni_volume: 'Tambahkan poni jatuh atau volume seimbang di atas',
  jaga_ketebalan_penuh: 'Jaga ketebalan penuh (hindari penipisan agresif)',
  layer_belakang_berdimensi: 'Beri sedikit layer/ketebalan di kepala belakang',
};

export function formatFactPair(key: string, value: string): string {
  if (key in FACT_LABELS) {
    return `${FACT_LABELS[key as keyof FactSet]} = ${FACT_VALUE_LABELS[value] ?? value}`;
  }
  if (key === 'gradasi' || key === 'strategi') {
    return `${key === 'gradasi' ? 'Gradasi' : 'Strategi'} = ${DERIVED_LABELS[value] ?? value}`;
  }
  return `${key} = ${value}`;
}

export function runForwardChaining(facts: FactSet): ForwardChainingResult {
  // Working memory menyimpan fakta awal (Set<string> berformat "key=value")
  const workingMemory = new Map<string, Set<string>>();
  for (const [k, v] of Object.entries(facts)) {
    workingMemory.set(k, new Set([v]));
  }

  const firedRuleCodes = new Set<string>();
  const steps: ForwardStep[] = [];
  const derivedIntermediate: ForwardChainingResult['derivedIntermediate'] = [];
  const modelMap = new Map<
    string,
    {
      model: string;
      ruleCodes: string[];
      source: 'wawancara' | 'pendukung';
      confidence?: number;
      rationales: string[];
    }
  >();

  let changed = true;
  let iteration = 0;

  // Siklus Match–Resolve–Act standar Forward Chaining (data-driven)
  while (changed && iteration < 10) {
    changed = false;
    iteration += 1;

    for (const rule of CHAINING_RULES) {
      if (firedRuleCodes.has(rule.code)) continue;

      const allSatisfied = Object.entries(rule.conditions).every(([k, expectedVal]) => {
        const vals = workingMemory.get(k);
        return vals ? vals.has(expectedVal) : false;
      });

      if (!allSatisfied) continue;

      firedRuleCodes.add(rule.code);
      changed = true;

      const matchedPremises = Object.entries(rule.conditions).map(([k, v]) => ({
        key: k,
        value: v,
        isDerived: k === 'gradasi' || k === 'strategi',
      }));

      const targetKey = rule.concludes.key;
      const targetVal = rule.concludes.value;
      if (!workingMemory.has(targetKey)) {
        workingMemory.set(targetKey, new Set());
      }
      workingMemory.get(targetKey)!.add(targetVal);

      steps.push({
        iteration,
        rule,
        matchedPremises,
        addedFact: { key: targetKey, value: targetVal },
      });

      if (targetKey === 'gradasi' || targetKey === 'strategi') {
        derivedIntermediate.push({
          key: targetKey,
          value: DERIVED_LABELS[targetVal] ?? targetVal,
          ruleCode: rule.code,
          rationale: rule.rationale,
        });
      }

      if (targetKey === 'model') {
        const existing = modelMap.get(targetVal);
        if (existing) {
          existing.ruleCodes.push(rule.code);
          if (rule.source === 'wawancara') existing.source = 'wawancara';
          if (rule.confidence && (!existing.confidence || rule.confidence > existing.confidence)) {
            existing.confidence = rule.confidence;
          }
          existing.rationales.push(rule.rationale);
        } else {
          modelMap.set(targetVal, {
            model: targetVal,
            ruleCodes: [rule.code],
            source: rule.source,
            confidence: rule.confidence,
            rationales: [rule.rationale],
          });
        }
      }
    }
  }

  const concludedModels = Array.from(modelMap.values()).sort((a, b) => {
    if (a.source !== b.source) return a.source === 'wawancara' ? -1 : 1;
    return b.ruleCodes.length - a.ruleCodes.length;
  });

  return {
    initialFacts: facts,
    steps,
    derivedIntermediate,
    concludedModels,
    firedCount: firedRuleCodes.size,
  };
}

export interface BackwardPremiseCheck {
  key: string;
  expectedValue: string;
  label: string;
  isDerivedGoal: boolean;
  fulfilled: boolean;
  actualValueLabel?: string;
  subRuleTrace?: {
    code: string;
    source: 'wawancara' | 'pendukung';
    conditions: Array<{ label: string; fulfilled: boolean; actualLabel?: string }>;
  };
}

export interface BackwardRuleTrace {
  rule: ChainingRule;
  fulfilledCount: number;
  totalCount: number;
  allFulfilled: boolean;
  premises: BackwardPremiseCheck[];
}

export interface BackwardChainingResult {
  goalModel: string;
  status: 'terbukti' | 'sebagian' | 'tidak_terbukti';
  statusLabel: string;
  summary: string;
  ruleTraces: BackwardRuleTrace[];
  missingRequirements: string[];
  alternatives: string[];
}

export function runBackwardChaining(
  goalModel: string,
  facts: FactSet
): BackwardChainingResult {
  const factLookup = facts as unknown as Record<string, string>;

  // Rekursi sederhana untuk memeriksa fakta antara (gradasi / strategi)
  const checkDerivedFact = (
    key: string,
    expectedValue: string
  ): {
    fulfilled: boolean;
    bestTrace?: BackwardPremiseCheck['subRuleTrace'];
  } => {
    const candidateSubRules = CHAINING_RULES.filter(
      (r) => r.concludes.key === key && r.concludes.value === expectedValue
    );
    let bestPartial: BackwardPremiseCheck['subRuleTrace'] | undefined;
    let bestFulfilledCount = -1;

    for (const subRule of candidateSubRules) {
      const conds = Object.entries(subRule.conditions).map(([ck, cv]) => {
        const actual = factLookup[ck];
        const ok = actual === cv;
        return {
          label: formatFactPair(ck, cv),
          fulfilled: ok,
          actualLabel: actual ? FACT_VALUE_LABELS[actual] ?? actual : undefined,
        };
      });
      const count = conds.filter((c) => c.fulfilled).length;
      const trace = {
        code: subRule.code,
        source: subRule.source,
        conditions: conds,
      };
      if (count === conds.length) {
        return { fulfilled: true, bestTrace: trace };
      }
      if (count > bestFulfilledCount) {
        bestFulfilledCount = count;
        bestPartial = trace;
      }
    }
    return { fulfilled: false, bestTrace: bestPartial };
  };

  // Cari seluruh aturan yang memiliki kesimpulan goalModel
  const goalRules = CHAINING_RULES.filter(
    (r) => r.concludes.key === 'model' && r.concludes.value === goalModel
  );

  const ruleTraces: BackwardRuleTrace[] = goalRules.map((rule) => {
    const premises: BackwardPremiseCheck[] = Object.entries(rule.conditions).map(([k, v]) => {
      const isDerivedGoal = k === 'gradasi' || k === 'strategi';
      if (isDerivedGoal) {
        const sub = checkDerivedFact(k, v);
        return {
          key: k,
          expectedValue: v,
          label: formatFactPair(k, v),
          isDerivedGoal: true,
          fulfilled: sub.fulfilled,
          subRuleTrace: sub.bestTrace,
        };
      }
      const actual = factLookup[k];
      return {
        key: k,
        expectedValue: v,
        label: formatFactPair(k, v),
        isDerivedGoal: false,
        fulfilled: actual === v,
        actualValueLabel: actual ? FACT_VALUE_LABELS[actual] ?? actual : undefined,
      };
    });

    const fulfilledCount = premises.filter((p) => p.fulfilled).length;
    return {
      rule,
      fulfilledCount,
      totalCount: premises.length,
      allFulfilled: fulfilledCount === premises.length,
      premises,
    };
  });

  // Urutkan aturan terbaik terlebih dahulu
  ruleTraces.sort((a, b) => {
    if (a.allFulfilled !== b.allFulfilled) return a.allFulfilled ? -1 : 1;
    const ratioA = a.totalCount > 0 ? a.fulfilledCount / a.totalCount : 0;
    const ratioB = b.totalCount > 0 ? b.fulfilledCount / b.totalCount : 0;
    return ratioB - ratioA;
  });

  const bestTrace = ruleTraces[0];
  let status: BackwardChainingResult['status'] = 'tidak_terbukti';
  let statusLabel = 'Tidak Terbukti';
  let summary = `Hipotesis "${goalModel}" belum terbukti dari fakta pengguna saat ini.`;

  if (bestTrace?.allFulfilled) {
    status = 'terbukti';
    statusLabel = 'Terbukti / Direkomendasikan';
    summary = `Hipotesis "${goalModel}" berhasil dibuktikan melalui aturan ${bestTrace.rule.code} karena seluruh fakta premis terpenuhi.`;
  } else if (bestTrace && bestTrace.fulfilledCount > 0) {
    status = 'sebagian';
    statusLabel = 'Terbukti Sebagian';
    summary = `Hipotesis "${goalModel}" memenuhi ${bestTrace.fulfilledCount} dari ${bestTrace.totalCount} premis pada aturan ${bestTrace.rule.code}, namun masih memerlukan penyesuaian.`;
  } else if (bestTrace) {
    summary = `Hipotesis "${goalModel}" tidak terpenuhi untuk kombinasi bentuk wajah ${FACE_SHAPE_LABELS[facts.bentuk_wajah]} dan kondisi rambut saat ini.`;
  }

  const missingRequirements: string[] = [];
  if (bestTrace && !bestTrace.allFulfilled) {
    for (const p of bestTrace.premises) {
      if (!p.fulfilled) {
        if (p.subRuleTrace) {
          for (const sc of p.subRuleTrace.conditions) {
            if (!sc.fulfilled) missingRequirements.push(sc.label);
          }
        } else {
          missingRequirements.push(p.label);
        }
      }
    }
  }

  // Ambil alternatif model dari Forward Chaining jika goal tidak terbukti penuh
  const forward = runForwardChaining(facts);
  const alternatives = forward.concludedModels
    .map((m) => m.model)
    .filter((m) => m !== goalModel)
    .slice(0, 3);

  return {
    goalModel,
    status,
    statusLabel,
    summary,
    ruleTraces,
    missingRequirements: Array.from(new Set(missingRequirements)),
    alternatives,
  };
}
