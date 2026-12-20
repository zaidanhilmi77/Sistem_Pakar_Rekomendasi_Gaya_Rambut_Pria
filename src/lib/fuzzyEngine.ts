import {
  BarberAdvisory,
  DefuzzificationCurvePoint,
  EvaluatedRule,
  FaceShapeKey,
  FuzzyInputs,
  FuzzyResult,
  FuzzyRule,
  FuzzySetShape,
  FuzzyVariableDef,
  OutputTermId,
  RankedRecommendation,
} from '../types';
import { HAIRSTYLES } from '../data/hairstyles';

// 4 Bentuk wajah utama hasil wawancara bersama staff barbershop
export const FACE_SHAPE_PRESETS: Array<{
  key: FaceShapeKey;
  label: string;
  shortDesc: string;
  faceRatio: number;
  jawSharpness: number;
}> = [
  {
    key: 'oval',
    label: 'Oval',
    shortDesc: 'Proporsi seimbang, agak melengkung',
    faceRatio: 1.38,
    jawSharpness: 4.4,
  },
  {
    key: 'bulat',
    label: 'Bulat',
    shortDesc: 'Lebar dengan pipi penuh',
    faceRatio: 1.12,
    jawSharpness: 1.8,
  },
  {
    key: 'persegi',
    label: 'Persegi',
    shortDesc: 'Rahang dan dahi tegas bersudut',
    faceRatio: 1.18,
    jawSharpness: 8.6,
  },
  {
    key: 'lonjong',
    label: 'Lonjong',
    shortDesc: 'Lebih panjang ke bawah, lebar sempit',
    faceRatio: 1.64,
    jawSharpness: 4.8,
  },
];

export const FACE_SHAPE_LABELS: Record<FaceShapeKey, string> = {
  oval: 'Oval',
  bulat: 'Bulat',
  persegi: 'Persegi',
  lonjong: 'Lonjong',
};

export const FUZZY_VARIABLES: Record<FuzzyVariableDef['id'], FuzzyVariableDef> = {
  faceRatio: {
    id: 'faceRatio',
    name: 'Rasio Panjang–Lebar Wajah',
    unit: 'rasio',
    min: 1.0,
    max: 1.8,
    step: 0.01,
    description: 'Perbandingan panjang dan lebar wajah (dahi, tulang pipi, serta rahang).',
    terms: [
      { id: 'lebar', label: 'Lebar', color: '#737373', shape: { kind: 'trap', params: [1.0, 1.0, 1.14, 1.30] } },
      { id: 'proporsional', label: 'Proporsional', color: '#2563EB', shape: { kind: 'tri', params: [1.18, 1.38, 1.56] } },
      { id: 'memanjang', label: 'Memanjang', color: '#DC2626', shape: { kind: 'trap', params: [1.44, 1.60, 1.80, 1.80] } },
    ],
  },
  jawSharpness: {
    id: 'jawSharpness',
    name: 'Ketegasan Garis Rahang & Dahi',
    unit: '/ 10',
    min: 0,
    max: 10,
    step: 0.1,
    description: '0 sudut lembut/membulat (pipi penuh), 10 rahang dan dahi tegas bersudut (persegi).',
    terms: [
      { id: 'lembut', label: 'Lembut', color: '#737373', shape: { kind: 'trap', params: [0, 0, 2.2, 4.8] } },
      { id: 'sedang', label: 'Sedang', color: '#2563EB', shape: { kind: 'tri', params: [2.8, 5.0, 7.2] } },
      { id: 'tegas', label: 'Tegas', color: '#DC2626', shape: { kind: 'trap', params: [5.5, 7.8, 10, 10] } },
    ],
  },
  hairTexture: {
    id: 'hairTexture',
    name: 'Jenis / Pola Rambut',
    unit: '/ 10',
    min: 0,
    max: 10,
    step: 0.1,
    description: '0 lurus (bisa disisir/diacak), 5 ikal/bergelombang, 10 keriting (volume tidak teratur).',
    terms: [
      { id: 'lurus', label: 'Lurus', color: '#737373', shape: { kind: 'trap', params: [0, 0, 2.0, 4.3] } },
      { id: 'bergelombang', label: 'Ikal / Bergelombang', color: '#2563EB', shape: { kind: 'tri', params: [2.5, 5.2, 7.8] } },
      { id: 'keriting', label: 'Keriting', color: '#DC2626', shape: { kind: 'trap', params: [6.0, 8.2, 10, 10] } },
    ],
  },
  hairVolume: {
    id: 'hairVolume',
    name: 'Ketebalan / Volume Rambut',
    unit: '/ 10',
    min: 0,
    max: 10,
    step: 0.1,
    description: '0 tipis (rawan terlihat kulit kepala), 5 sedang, 10 tebal/mengembang.',
    terms: [
      { id: 'tipis', label: 'Tipis', color: '#737373', shape: { kind: 'trap', params: [0, 0, 2.4, 4.8] } },
      { id: 'sedang', label: 'Sedang', color: '#2563EB', shape: { kind: 'tri', params: [3.0, 5.2, 7.4] } },
      { id: 'tebal', label: 'Tebal', color: '#DC2626', shape: { kind: 'trap', params: [5.8, 8.0, 10, 10] } },
    ],
  },
  maintenance: {
    id: 'maintenance',
    name: 'Kebiasaan Menata Rambut Harian',
    unit: '/ 10',
    min: 0,
    max: 10,
    step: 0.1,
    description: '0 praktis tanpa pomade/styling, 10 rajin menata setiap hari (pomade/powder/blow).',
    terms: [
      { id: 'praktis', label: 'Praktis', color: '#737373', shape: { kind: 'trap', params: [0, 0, 2.5, 4.8] } },
      { id: 'sedang', label: 'Sedang', color: '#2563EB', shape: { kind: 'tri', params: [3.0, 5.2, 7.4] } },
      { id: 'styling', label: 'Rajin Styling', color: '#DC2626', shape: { kind: 'trap', params: [5.8, 8.0, 10, 10] } },
    ],
  },
  styleIndex: {
    id: 'styleIndex',
    name: 'Indeks Kompleksitas & Volume Gaya',
    unit: 'skor',
    min: 0,
    max: 100,
    step: 0.5,
    description: 'Output defuzzifikasi Mamdani (0–100) yang menentukan karakter potongan pria ideal.',
    terms: [
      { id: 'minimalis', label: 'Minimalis', color: '#737373', shape: { kind: 'trap', params: [0, 0, 20, 44] } },
      { id: 'seimbang', label: 'Seimbang', color: '#2563EB', shape: { kind: 'tri', params: [28, 50, 72] } },
      { id: 'dinamis', label: 'Dinamis', color: '#DC2626', shape: { kind: 'trap', params: [56, 80, 100, 100] } },
    ],
  },
};

export const FUZZY_RULES: FuzzyRule[] = [
  // 7 Aturan Utama dari Draf Wawancara Narasumber Barbershop (Halaman 5 PDF)
  {
    id: 'rw1',
    code: 'W01',
    conditions: { faceRatio: 'lebar', jawSharpness: 'lembut', hairTexture: 'lurus' },
    output: 'seimbang',
    rationale: 'Wajah bulat + rambut lurus: samping dirapikan (taper), hindari potongan terlalu tipis.',
    suggestedStyles: ['Taper Medium Serbaguna', 'Modern Taper Quiff'],
    source: 'wawancara',
    expertConfidence: 0.8,
  },
  {
    id: 'rw2',
    code: 'W02',
    conditions: { faceRatio: 'lebar', jawSharpness: 'lembut', hairVolume: 'tebal' },
    output: 'seimbang',
    rationale: 'Wajah bulat + rambut sangat tebal: kurangi volume atas & samping dengan gradasi; hindari potong rata tebal.',
    suggestedStyles: ['Textured Layered Top (Kurangi Bulk)', 'Modern Taper Quiff'],
    source: 'wawancara',
  },
  {
    id: 'rw3',
    code: 'W03',
    conditions: { faceRatio: 'lebar', jawSharpness: 'tegas' },
    output: 'minimalis',
    rationale: 'Wajah persegi: model mirip crew cut, sisi tidak terlalu tipis supaya tidak terlihat botak.',
    suggestedStyles: ['Classic Crew Cut', 'French Crop / Textured Crop'],
    source: 'wawancara',
  },
  {
    id: 'rw4',
    code: 'W04',
    conditions: { faceRatio: 'memanjang', hairVolume: 'sedang' },
    output: 'dinamis',
    rationale: 'Wajah lonjong: two block atau fade dengan poni & atas bervolume; hindari potongan terlalu tinggi.',
    suggestedStyles: ['Korean Two-Block', 'Modern Mullet'],
    source: 'wawancara',
  },
  {
    id: 'rw5',
    code: 'W05',
    conditions: { faceRatio: 'memanjang', hairVolume: 'tipis' },
    output: 'seimbang',
    rationale: 'Wajah lonjong + rambut tipis: medium crop tanpa fade tinggi, poni di atas, samping taper.',
    suggestedStyles: ['Medium Crop Taper', 'Taper Medium Serbaguna'],
    source: 'wawancara',
  },
  {
    id: 'rw6',
    code: 'W06',
    conditions: { hairVolume: 'tipis', maintenance: 'praktis' },
    output: 'minimalis',
    rationale: 'Rambut tipis (semua bentuk wajah): pilih potongan penuh dan bertekstur; hindari penipisan agresif.',
    suggestedStyles: ['Medium Crop Taper', 'French Crop / Textured Crop', 'Classic Crew Cut'],
    source: 'wawancara',
  },
  {
    id: 'rw7',
    code: 'W07',
    conditions: { faceRatio: 'proporsional', maintenance: 'sedang' },
    output: 'seimbang',
    rationale: 'Model serbaguna (semua bentuk wajah): taper dengan panjang atas medium atau lebih panjang.',
    suggestedStyles: ['Taper Medium Serbaguna', 'Classic Side Part', 'Modern Taper Quiff'],
    source: 'wawancara',
    expertConfidence: 0.75,
  },

  // Aturan Pendukung Fuzzy Mamdani (Melengkapi Ruang Kombinasi)
  {
    id: 'r08',
    code: 'R08',
    conditions: { faceRatio: 'lebar', jawSharpness: 'lembut', maintenance: 'praktis' },
    output: 'minimalis',
    rationale: 'Wajah bulat dengan kebiasaan praktis serasi dengan French crop atau taper pendek ringan.',
    suggestedStyles: ['French Crop / Textured Crop', 'Classic Crew Cut'],
    source: 'pendukung',
  },
  {
    id: 'r09',
    code: 'R09',
    conditions: { faceRatio: 'lebar', jawSharpness: 'lembut', maintenance: 'styling' },
    output: 'dinamis',
    rationale: 'Wajah bulat dengan minat styling tinggi bisa memakai undercut rapi atau slick back bervolume atas.',
    suggestedStyles: ['Undercut Klasik', 'Textured Slick Back'],
    source: 'pendukung',
  },
  {
    id: 'r10',
    code: 'R10',
    conditions: { faceRatio: 'lebar', jawSharpness: 'tegas', hairTexture: 'lurus' },
    output: 'seimbang',
    rationale: 'Wajah persegi lurus tampil rapi dengan side part atau crew cut medium.',
    suggestedStyles: ['Classic Side Part', 'Classic Crew Cut'],
    source: 'pendukung',
  },
  {
    id: 'r11',
    code: 'R11',
    conditions: { faceRatio: 'lebar', jawSharpness: 'tegas', hairTexture: 'bergelombang' },
    output: 'dinamis',
    rationale: 'Tekstur ikal pada wajah persegi melembutkan sudut rahang dan cocok dengan taper ikal atau mullet.',
    suggestedStyles: ['Defined Curly Taper', 'Modern Mullet'],
    source: 'pendukung',
  },
  {
    id: 'r12',
    code: 'R12',
    conditions: { faceRatio: 'proporsional', hairTexture: 'lurus', hairVolume: 'tipis' },
    output: 'minimalis',
    rationale: 'Wajah oval rambut lurus tipis tampak lebih penuh dengan potongan berponi ringan tanpa ditipiskan.',
    suggestedStyles: ['Medium Crop Taper', 'French Crop / Textured Crop'],
    source: 'pendukung',
  },
  {
    id: 'r13',
    code: 'R13',
    conditions: { faceRatio: 'proporsional', hairTexture: 'lurus', hairVolume: 'sedang' },
    output: 'seimbang',
    rationale: 'Wajah oval adalah yang paling fleksibel dan cocok dengan hampir seluruh potongan klasik.',
    suggestedStyles: ['Classic Side Part', 'Taper Medium Serbaguna'],
    source: 'pendukung',
  },
  {
    id: 'r14',
    code: 'R14',
    conditions: { faceRatio: 'proporsional', hairTexture: 'lurus', hairVolume: 'tebal' },
    output: 'dinamis',
    rationale: 'Rambut lurus tebal pada wajah oval ideal dibentuk two block, mullet, atau slick back.',
    suggestedStyles: ['Korean Two-Block', 'Modern Mullet', 'Textured Slick Back'],
    source: 'pendukung',
  },
  {
    id: 'r15',
    code: 'R15',
    conditions: { faceRatio: 'proporsional', hairTexture: 'bergelombang', maintenance: 'sedang' },
    output: 'seimbang',
    rationale: 'Rambut ikal mudah diatur ke kiri atau kanan, ideal untuk quiff atau taper medium.',
    suggestedStyles: ['Modern Taper Quiff', 'Taper Medium Serbaguna'],
    source: 'pendukung',
  },
  {
    id: 'r16',
    code: 'R16',
    conditions: { faceRatio: 'proporsional', hairTexture: 'bergelombang', maintenance: 'styling' },
    output: 'dinamis',
    rationale: 'Ikal alami dengan penataan rutin memaksimalkan karakter mullet modern atau undercut panjang.',
    suggestedStyles: ['Modern Mullet', 'Undercut Klasik'],
    source: 'pendukung',
  },
  {
    id: 'r17',
    code: 'R17',
    conditions: { faceRatio: 'proporsional', hairTexture: 'keriting', hairVolume: 'sedang' },
    output: 'dinamis',
    rationale: 'Rambut keriting sedang dikendalikan volumenya melalui gradasi taper bersih di sisi samping.',
    suggestedStyles: ['Defined Curly Taper', 'Modern Mullet'],
    source: 'pendukung',
  },
  {
    id: 'r18',
    code: 'R18',
    conditions: { faceRatio: 'proporsional', hairTexture: 'keriting', hairVolume: 'tebal' },
    output: 'dinamis',
    rationale: 'Keriting tebal membutuhkan pengurangan bulk terukur agar tidak mengembang tak beraturan.',
    suggestedStyles: ['Defined Curly Taper', 'Textured Layered Top (Kurangi Bulk)'],
    source: 'pendukung',
  },
  {
    id: 'r19',
    code: 'R19',
    conditions: { faceRatio: 'memanjang', hairTexture: 'lurus', maintenance: 'praktis' },
    output: 'seimbang',
    rationale: 'Wajah lonjong lurus praktis tetap butuh poni jatuh agar dahi terlihat lebih proporsional.',
    suggestedStyles: ['Medium Crop Taper', 'Classic Side Part'],
    source: 'pendukung',
  },
  {
    id: 'r20',
    code: 'R20',
    conditions: { faceRatio: 'memanjang', hairTexture: 'bergelombang', maintenance: 'styling' },
    output: 'dinamis',
    rationale: 'Gelombang samping pada two block atau mullet menyeimbangkan panjang wajah lonjong.',
    suggestedStyles: ['Korean Two-Block', 'Modern Mullet'],
    source: 'pendukung',
  },
  {
    id: 'r21',
    code: 'R21',
    conditions: { faceRatio: 'memanjang', hairTexture: 'keriting' },
    output: 'dinamis',
    rationale: 'Ikal alami menambah dimensi lebar samping yang sangat menguntungkan bagi wajah lonjong.',
    suggestedStyles: ['Defined Curly Taper', 'Modern Mullet'],
    source: 'pendukung',
  },
  {
    id: 'r22',
    code: 'R22',
    conditions: { hairTexture: 'keriting', maintenance: 'praktis' },
    output: 'seimbang',
    rationale: 'Keriting dengan penataan minimal cukup ditangani dengan taper rapi di samping dan atas terkontrol.',
    suggestedStyles: ['Defined Curly Taper', 'Taper Medium Serbaguna'],
    source: 'pendukung',
  },
  {
    id: 'r23',
    code: 'R23',
    conditions: { hairVolume: 'tipis', maintenance: 'styling' },
    output: 'seimbang',
    rationale: 'Gunakan pomade ringan atau hair powder agar rambut tipis tampak penuh tanpa lepek.',
    suggestedStyles: ['Taper Medium Serbaguna', 'Medium Crop Taper'],
    source: 'pendukung',
  },
  {
    id: 'r24',
    code: 'R24',
    conditions: { hairVolume: 'tebal', maintenance: 'praktis' },
    output: 'minimalis',
    rationale: 'Rambut tebal dengan perawatan praktis paling nyaman memakai pengurangan bulk dan gradasi rapi.',
    suggestedStyles: ['Textured Layered Top (Kurangi Bulk)', 'French Crop / Textured Crop'],
    source: 'pendukung',
  },
];

export const OUTPUT_CATEGORY_META: Record<
  OutputTermId,
  { label: string; description: string }
> = {
  minimalis: {
    label: 'Minimalis & Praktis',
    description:
      'Potongan pria ringkas dengan perawatan minimal yang menonjolkan bentuk alami wajah tanpa membutuhkan penataan harian yang lama.',
  },
  seimbang: {
    label: 'Seimbang & Klasik',
    description:
      'Gaya proporsional dan serbaguna (seperti taper medium atau side part) dengan struktur rapi serta tekstur moderat.',
  },
  dinamis: {
    label: 'Dinamis & Bervolume',
    description:
      'Potongan bervolume atau berlayer (seperti mullet, two block, slick back) untuk membingkai kontur wajah secara ekspresif.',
  },
};

export function evaluateMembership(x: number, shape: FuzzySetShape): number {
  if (shape.kind === 'tri') {
    const [a, b, c] = shape.params;
    if (x <= a || x >= c) return 0;
    if (x === b) return 1;
    if (x < b) return (x - a) / (b - a);
    return (c - x) / (c - b);
  }
  const [a, b, c, d] = shape.params;
  if (x < a || x > d) return 0;
  if (x >= b && x <= c) return 1;
  if (x < b) return b === a ? 1 : (x - a) / (b - a);
  return d === c ? 1 : (d - x) / (d - c);
}

export function fuzzifyVariable(varDef: FuzzyVariableDef, x: number): Record<string, number> {
  const result: Record<string, number> = {};
  for (const term of varDef.terms) {
    result[term.id] = Number(evaluateMembership(x, term.shape).toFixed(4));
  }
  return result;
}

export function detectFaceShape(faceRatio: number, jawSharpness: number): FaceShapeKey {
  if (faceRatio >= 1.50) return 'lonjong';
  if (faceRatio < 1.24) {
    return jawSharpness >= 5.5 ? 'persegi' : 'bulat';
  }
  if (jawSharpness >= 7.0) return 'persegi';
  return 'oval';
}

function getDominantTerm(map: Record<string, number>): string {
  let bestKey = '';
  let bestVal = -1;
  for (const [k, v] of Object.entries(map)) {
    if (v > bestVal) {
      bestVal = v;
      bestKey = k;
    }
  }
  return bestKey;
}

const CONDITION_LABEL_MAP: Record<string, Record<string, string>> = {
  faceRatio: { lebar: 'Lebar', proporsional: 'Proporsional', memanjang: 'Memanjang' },
  jawSharpness: { lembut: 'Lembut', sedang: 'Sedang', tegas: 'Tegas' },
  hairTexture: { lurus: 'Lurus', bergelombang: 'Ikal/Bergelombang', keriting: 'Keriting' },
  hairVolume: { tipis: 'Tipis', sedang: 'Sedang', tebal: 'Tebal' },
  maintenance: { praktis: 'Praktis', sedang: 'Sedang', styling: 'Rajin Styling' },
};

const VARIABLE_SHORT_LABEL: Record<string, string> = {
  faceRatio: 'Rasio Wajah',
  jawSharpness: 'Rahang',
  hairTexture: 'Tekstur',
  hairVolume: 'Volume',
  maintenance: 'Perawatan',
};

export function formatRuleAntecedent(rule: FuzzyRule): string {
  return Object.entries(rule.conditions)
    .map(([key, term]) => {
      if (!term) return '';
      return `${VARIABLE_SHORT_LABEL[key]} ${CONDITION_LABEL_MAP[key]?.[term] ?? term}`;
    })
    .filter(Boolean)
    .join(' DAN ');
}

export function runFuzzySystem(inputs: FuzzyInputs): FuzzyResult {
  const detectedFaceShape =
    inputs.faceShapeOverride ?? detectFaceShape(inputs.faceRatio, inputs.jawSharpness);

  // Tahap 1: Fuzzifikasi
  const fuzzification = {
    faceRatio: fuzzifyVariable(FUZZY_VARIABLES.faceRatio, inputs.faceRatio),
    jawSharpness: fuzzifyVariable(FUZZY_VARIABLES.jawSharpness, inputs.jawSharpness),
    hairTexture: fuzzifyVariable(FUZZY_VARIABLES.hairTexture, inputs.hairTexture),
    hairVolume: fuzzifyVariable(FUZZY_VARIABLES.hairVolume, inputs.hairVolume),
    maintenance: fuzzifyVariable(FUZZY_VARIABLES.maintenance, inputs.maintenance),
  };

  // Tahap 2: Evaluasi Aturan (Inferensi Mamdani — operator MIN)
  const allRules: EvaluatedRule[] = FUZZY_RULES.map((rule) => {
    const premiseDegrees: Array<{ variable: string; term: string; mu: number }> = [];
    for (const [varKey, termId] of Object.entries(rule.conditions)) {
      if (!termId) continue;
      const muMap = fuzzification[varKey as keyof typeof fuzzification];
      const mu = muMap?.[termId] ?? 0;
      premiseDegrees.push({
        variable: VARIABLE_SHORT_LABEL[varKey] ?? varKey,
        term: CONDITION_LABEL_MAP[varKey]?.[termId] ?? termId,
        mu,
      });
    }
    const firingStrength =
      premiseDegrees.length > 0 ? Math.min(...premiseDegrees.map((p) => p.mu)) : 0;
    return {
      rule,
      premiseDegrees,
      firingStrength: Number(firingStrength.toFixed(4)),
    };
  });

  const activeRules = allRules
    .filter((r) => r.firingStrength > 0)
    .sort((a, b) => b.firingStrength - a.firingStrength);

  // Tahap 3: Agregasi Output (operator MAX)
  const outputStrengths: Record<OutputTermId, number> = {
    minimalis: 0,
    seimbang: 0,
    dinamis: 0,
  };
  for (const evaluated of activeRules) {
    const out = evaluated.rule.output;
    if (evaluated.firingStrength > outputStrengths[out]) {
      outputStrengths[out] = evaluated.firingStrength;
    }
  }

  // Tahap 4: Defuzzifikasi Centroid (201 titik diskrit, z = 0..100 step 0.5)
  const outVar = FUZZY_VARIABLES.styleIndex;
  const curve: DefuzzificationCurvePoint[] = [];
  let numeratorSum = 0;
  let denominatorSum = 0;

  for (let i = 0; i <= 200; i++) {
    const z = i * 0.5;
    const minVal = Math.min(outputStrengths.minimalis, evaluateMembership(z, outVar.terms[0].shape));
    const midVal = Math.min(outputStrengths.seimbang, evaluateMembership(z, outVar.terms[1].shape));
    const dynVal = Math.min(outputStrengths.dinamis, evaluateMembership(z, outVar.terms[2].shape));
    const aggregated = Math.max(minVal, midVal, dynVal);
    curve.push({ z, minimalis: minVal, seimbang: midVal, dinamis: dynVal, aggregated });
    numeratorSum += z * aggregated;
    denominatorSum += aggregated;
  }

  const centroid = denominatorSum > 0 ? numeratorSum / denominatorSum : 50;

  let outputCategory: OutputTermId = 'seimbang';
  if (centroid < 38) outputCategory = 'minimalis';
  else if (centroid > 62) outputCategory = 'dinamis';

  const outputMeta = OUTPUT_CATEGORY_META[outputCategory];

  // Tahap 5: Pemeringkatan Seluruh Kandidat Gaya Rambut Pria
  const dominantTexture = getDominantTerm(fuzzification.hairTexture) as
    | 'lurus'
    | 'bergelombang'
    | 'keriting';
  const dominantVolume = getDominantTerm(fuzzification.hairVolume) as
    | 'tipis'
    | 'sedang'
    | 'tebal';

  const allRanked: RankedRecommendation[] = HAIRSTYLES
    .map((style) => {
      const centroidDist = Math.abs(style.targetStyleIndex - centroid);
      const centroidAlignment = Math.max(0, 100 - centroidDist * 1.55);

      const faceExact = style.suitableFaces.includes(detectedFaceShape);
      const faceAlignment = faceExact ? 100 : 48;

      let textureWeighted = 0;
      for (const tex of style.suitableTextures) {
        textureWeighted = Math.max(textureWeighted, fuzzification.hairTexture[tex] ?? 0);
      }
      let volumeWeighted = 0;
      for (const vol of style.suitableVolumes) {
        volumeWeighted = Math.max(volumeWeighted, fuzzification.hairVolume[vol] ?? 0);
      }
      const textureAlignment = (textureWeighted * 0.65 + volumeWeighted * 0.35) * 100;

      const lengthMatch = style.length === inputs.lengthPref ? 100 : 62;
      const occasionMatch =
        inputs.occasionPref === 'serbaguna' || style.occasion === 'serbaguna'
          ? 95
          : style.occasion === inputs.occasionPref
          ? 100
          : 72;
      const maintDist = Math.abs(style.targetMaintenance - inputs.maintenance);
      const maintMatch = Math.max(30, 100 - maintDist * 10);
      const growthMatch =
        !style.preferredGrowth ||
        inputs.hairGrowth === 'fleksibel' ||
        style.preferredGrowth.includes(inputs.hairGrowth)
          ? 100
          : 65;

      const preferenceAlignment =
        lengthMatch * 0.35 + maintMatch * 0.3 + occasionMatch * 0.2 + growthMatch * 0.15;

      const relatedRules = activeRules.filter((ar) =>
        ar.rule.suggestedStyles.includes(style.name)
      );
      const ruleBonus =
        relatedRules.length > 0 ? Math.min(10, relatedRules[0].firingStrength * 10) : 0;

      const rawScore =
        centroidAlignment * 0.28 +
        faceAlignment * 0.25 +
        textureAlignment * 0.24 +
        preferenceAlignment * 0.23 +
        ruleBonus;

      const matchScore = Math.min(99, Math.max(40, Math.round(rawScore)));

      const reasons: string[] = [];
      if (faceExact) {
        reasons.push(`Selaras untuk bentuk wajah ${FACE_SHAPE_LABELS[detectedFaceShape]}.`);
      }
      if (style.suitableTextures.includes(dominantTexture)) {
        reasons.push(
          `Optimal untuk rambut ${dominantTexture === 'bergelombang' ? 'ikal/bergelombang' : dominantTexture}.`
        );
      }
      if (style.suitableVolumes.includes(dominantVolume)) {
        reasons.push(`Mendukung ketebalan rambut ${dominantVolume}.`);
      }
      if (relatedRules.some((r) => r.rule.source === 'wawancara')) {
        const wCodes = relatedRules
          .filter((r) => r.rule.source === 'wawancara')
          .map((r) => r.rule.code)
          .join(', ');
        reasons.push(`Didukung aturan langsung wawancara barber (${wCodes}).`);
      }

      return {
        style,
        matchScore,
        centroidAlignment: Math.round(centroidAlignment),
        textureAlignment: Math.round(textureAlignment),
        faceAlignment: Math.round(faceAlignment),
        preferenceAlignment: Math.round(preferenceAlignment),
        reasons: reasons.slice(0, 3),
        relatedRuleCodes: relatedRules.map((r) => r.rule.code),
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  const recommendations = allRanked.slice(0, 6);

  // Tahap 6: Saran Gradasi, Pantangan & Validasi Keinginan Pelanggan (Dari Wawancara)
  const avoidWarnings: string[] = [];
  if (detectedFaceShape === 'bulat' && inputs.hairTexture <= 3.8) {
    avoidWarnings.push(
      'Wajah bulat dengan rambut lurus sebaiknya menghindari potongan samping yang terlalu tipis; pilih taper rapi (W01).'
    );
  }
  if (detectedFaceShape === 'bulat' && inputs.hairVolume >= 6.8) {
    avoidWarnings.push(
      'Wajah bulat dengan rambut tebal/kaku: hindari potongan rata tebal yang mengembang di samping karena membuat kepala terlihat makin lebar (W02).'
    );
  }
  if (detectedFaceShape === 'persegi') {
    avoidWarnings.push(
      'Wajah persegi: hindari sisi samping terlalu tipis atau skin tinggi supaya tidak tampak terlalu botak (W03).'
    );
  }
  if (detectedFaceShape === 'lonjong') {
    avoidWarnings.push(
      'Wajah lonjong: hindari potongan terlalu tinggi di atas dan fade terlalu tipis/tinggi di samping agar wajah tidak terlihat semakin panjang (W04).'
    );
  }
  if (inputs.hairVolume <= 3.5) {
    avoidWarnings.push(
      'Rambut tipis: hindari penipisan agresif (thinning berlebihan) serta fade terlalu tinggi agar kulit kepala tidak terlihat tembus, terutama di area dahi (W06).'
    );
  }

  let recommendedFade = 'Taper Halus (0,5–1,5) — fleksibel untuk semua bentuk wajah';
  if (detectedFaceShape === 'lonjong' && inputs.hairVolume <= 3.5) {
    recommendedFade = 'Taper Rendah tanpa High Fade — jaga sisi & dahi tetap penuh';
  } else if (detectedFaceShape === 'lonjong') {
    recommendedFade = 'Mid Fade atau Taper — seimbangkan dengan poni/volume di atas';
  } else if (detectedFaceShape === 'bulat' && inputs.hairVolume >= 6.5) {
    recommendedFade = 'Low / Mid Fade disertai pengurangan volume (bulk)';
  } else if (detectedFaceShape === 'persegi') {
    recommendedFade = 'Taper sedang (tidak terlalu tipis agar siluet tidak botak)';
  }

  const headAndGrowthNotes: string[] = [];
  if (inputs.backHeadShape === 'rata') {
    headAndGrowthNotes.push(
      'Kepala belakang rata: minta barber menjaga sedikit ketebalan/layer di bagian belakang agar siluet tampak lebih berdimensi.'
    );
  } else {
    headAndGrowthNotes.push(
      'Kepala belakang menonjol: gradasi rendah atau taper halus membantu transisi belakang tampak rapi dan seimbang.'
    );
  }
  if (inputs.hairGrowth !== 'fleksibel') {
    headAndGrowthNotes.push(
      `Arah tumbuh rambut ${inputs.hairGrowth}: jika berganti ke model berlawanan arah (seperti slick back atau quiff), rambut memerlukan waktu adaptasi.`
    );
  }

  let desiredCheck: BarberAdvisory['desiredCheck'] | undefined;
  if (inputs.desiredStyleId) {
    const matched = allRanked.find((r) => r.style.id === inputs.desiredStyleId);
    const best = recommendations[0];
    if (matched) {
      const isRecommended = matched.matchScore >= 72 && matched.style.suitableFaces.includes(detectedFaceShape);
      desiredCheck = {
        styleName: matched.style.name,
        isRecommended,
        score: matched.matchScore,
        feedback: isRecommended
          ? `Pilihan "${matched.style.name}" selaras dengan bentuk wajah ${FACE_SHAPE_LABELS[detectedFaceShape]} dan karakter rambutmu.`
          : `Sesuai prinsip barber, "${matched.style.name}" kurang optimal untuk kombinasi wajah ${FACE_SHAPE_LABELS[detectedFaceShape]} dan kondisi rambut saat ini.`,
        alternativeName:
          !isRecommended && best && best.style.id !== matched.style.id ? best.style.name : undefined,
      };
    }
  }

  return {
    inputs,
    detectedFaceShape,
    faceShapeLabel: FACE_SHAPE_LABELS[detectedFaceShape],
    fuzzification,
    allRules,
    activeRules,
    outputStrengths,
    curve,
    numeratorSum: Number(numeratorSum.toFixed(2)),
    denominatorSum: Number(denominatorSum.toFixed(2)),
    centroid: Number(centroid.toFixed(2)),
    outputCategory,
    outputCategoryLabel: outputMeta.label,
    outputExplanation: outputMeta.description,
    recommendations,
    advisory: {
      recommendedFade,
      avoidWarnings,
      headAndGrowthNotes,
      desiredCheck,
    },
  };
}

export const DEFAULT_INPUTS: FuzzyInputs = {
  userName: '',
  faceShapeOverride: 'oval',
  faceRatio: 1.38,
  jawSharpness: 4.4,
  hairTexture: 4.5,
  hairVolume: 5.2,
  maintenance: 5.0,
  lengthPref: 'sedang',
  occasionPref: 'serbaguna',
  backHeadShape: 'rata',
  hairGrowth: 'fleksibel',
  desiredStyleId: '',
};
