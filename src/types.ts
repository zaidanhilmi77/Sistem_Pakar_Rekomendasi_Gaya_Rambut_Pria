export type FaceShapeKey = 'oval' | 'bulat' | 'persegi' | 'lonjong';
export type LengthPreference = 'pendek' | 'sedang' | 'panjang';
export type OccasionPreference = 'kasual' | 'serbaguna' | 'formal';
export type BackHeadShape = 'rata' | 'menonjol';
export type HairGrowthDirection = 'fleksibel' | 'kedepan' | 'kesamping' | 'kebelakang';

export interface FuzzyInputs {
  userName: string;
  faceShapeOverride: FaceShapeKey | null;
  faceRatio: number; // 1.00 - 1.80 (rasio panjang terhadap lebar wajah)
  jawSharpness: number; // 0 - 10 (0 lembut/membulat, 10 rahang tegas/persegi)
  hairTexture: number; // 0 - 10 (0 lurus, 5 ikal/bergelombang, 10 keriting)
  hairVolume: number; // 0 - 10 (0 tipis, 5 sedang, 10 tebal)
  maintenance: number; // 0 - 10 (0 malas/praktis, 5 sedang, 10 rajin styling)
  lengthPref: LengthPreference;
  occasionPref: OccasionPreference;
  backHeadShape: BackHeadShape;
  hairGrowth: HairGrowthDirection;
  desiredStyleId: string; // '' berarti belum menentukan model khusus
}

export type FuzzySetShape =
  | { kind: 'trap'; params: [number, number, number, number] }
  | { kind: 'tri'; params: [number, number, number] };

export interface LinguisticTerm {
  id: string;
  label: string;
  color: string;
  shape: FuzzySetShape;
}

export interface FuzzyVariableDef {
  id: 'faceRatio' | 'jawSharpness' | 'hairTexture' | 'hairVolume' | 'maintenance' | 'styleIndex';
  name: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  description: string;
  terms: LinguisticTerm[];
}

export type OutputTermId = 'minimalis' | 'seimbang' | 'dinamis';

export interface FuzzyRule {
  id: string;
  code: string;
  conditions: Partial<{
    faceRatio: 'lebar' | 'proporsional' | 'memanjang';
    jawSharpness: 'lembut' | 'sedang' | 'tegas';
    hairTexture: 'lurus' | 'bergelombang' | 'keriting';
    hairVolume: 'tipis' | 'sedang' | 'tebal';
    maintenance: 'praktis' | 'sedang' | 'styling';
  }>;
  output: OutputTermId;
  rationale: string;
  suggestedStyles: string[];
  source: 'wawancara' | 'pendukung';
  expertConfidence?: number; // acuan keyakinan pakar dari wawancara (mis. 0.7 - 0.8)
}

export interface EvaluatedRule {
  rule: FuzzyRule;
  premiseDegrees: Array<{ variable: string; term: string; mu: number }>;
  firingStrength: number; // alpha_i = min(premiseDegrees)
}

export interface HairstyleItem {
  id: string;
  name: string;
  length: LengthPreference;
  occasion: OccasionPreference;
  fadeType: string;
  suitableFaces: FaceShapeKey[];
  suitableTextures: Array<'lurus' | 'bergelombang' | 'keriting'>;
  suitableVolumes: Array<'tipis' | 'sedang' | 'tebal'>;
  preferredGrowth?: HairGrowthDirection[];
  targetMaintenance: number; // 0-10
  targetStyleIndex: number; // 0-100 centroid alignment
  categoryLabel: string;
  summary: string;
  stylingTip: string;
  barberNote: string;
  avoidIf?: string;
  imageUrl?: string;
  accentTone: string;
  interviewNote?: string;
}

export interface RankedRecommendation {
  style: HairstyleItem;
  matchScore: number; // 0 - 100
  centroidAlignment: number;
  textureAlignment: number;
  faceAlignment: number;
  preferenceAlignment: number;
  reasons: string[];
  relatedRuleCodes: string[];
}

export interface BarberAdvisory {
  recommendedFade: string;
  avoidWarnings: string[];
  headAndGrowthNotes: string[];
  desiredCheck?: {
    styleName: string;
    isRecommended: boolean;
    score: number;
    feedback: string;
    alternativeName?: string;
  };
}

export interface DefuzzificationCurvePoint {
  z: number;
  minimalis: number;
  seimbang: number;
  dinamis: number;
  aggregated: number;
}

export interface FuzzyResult {
  inputs: FuzzyInputs;
  detectedFaceShape: FaceShapeKey;
  faceShapeLabel: string;
  fuzzification: {
    faceRatio: Record<string, number>;
    jawSharpness: Record<string, number>;
    hairTexture: Record<string, number>;
    hairVolume: Record<string, number>;
    maintenance: Record<string, number>;
  };
  allRules: EvaluatedRule[];
  activeRules: EvaluatedRule[];
  outputStrengths: Record<OutputTermId, number>;
  curve: DefuzzificationCurvePoint[];
  numeratorSum: number;
  denominatorSum: number;
  centroid: number;
  outputCategory: OutputTermId;
  outputCategoryLabel: string;
  outputExplanation: string;
  recommendations: RankedRecommendation[];
  advisory: BarberAdvisory;
}

export interface ConsultationRecord {
  id: string;
  createdAt: string;
  inputs: FuzzyInputs;
  detectedFaceShape: FaceShapeKey;
  faceShapeLabel: string;
  centroid: number;
  outputCategoryLabel: string;
  topStyleId: string;
  topStyleName: string;
  topScore: number;
  activeRuleCount: number;
}
