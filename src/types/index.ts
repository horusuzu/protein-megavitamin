// ==========================================
// Protein + Megavitamin Habit - 型定義
// ==========================================

export type Gender = 'male' | 'female' | 'other';
export type ActivityLevel = 'sedentary' | 'standard' | 'active';
export type DietTendency = 'low' | 'normal' | 'high';

export type SymptomTag =
  | 'fatigue'
  | 'morning_difficulty'
  | 'depression'
  | 'anxiety'
  | 'irritability'
  | 'poor_concentration'
  | 'insomnia'
  | 'brain_fog'
  | 'cold_sensitivity'
  | 'postmeal_sleepiness'
  | 'digestive_issues'
  | 'pms'
  | 'heavy_period'
  | 'muscle_weakness'
  | 'slow_recovery'
  | 'skin_issues'
  | 'hair_loss'
  | 'adhd_tendency'
  | 'asd_tendency'
  | 'orthostatic_dysregulation'
  | 'postpartum'
  | 'ice_craving'
  | 'child_developmental_delay'
  | 'child_hyperactivity'
  | 'child_speech_delay'
  | 'child_emotional_instability'
  | 'child_picky_eating';

export type SupplementCategory =
  | 'protein'
  | 'protein_routine'
  | 'vitamin_c'
  | 'vitamin_d3'
  | 'vitamin_b_complex'
  | 'vitamin_b12_candidate'
  | 'magnesium'
  | 'zinc'
  | 'omega_3'
  | 'iron_candidate'
  | 'niacinamide';

export type TimeSlot = 'morning' | 'noon' | 'evening' | 'bedtime';

export interface UserProfile {
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  dietTendency: DietTendency;
  existingConditions: string[];
  symptoms: SymptomTag[];
  /** 飲酒習慣がある */
  drinksAlcohol?: boolean;
  /** 喫煙習慣がある */
  smokesTobacco?: boolean;
}

export interface SafetyFlags {
  isUnder18: boolean;
  isPregnantOrNursing: boolean;
  hasKidneyDisease: boolean;
  hasLiverDisease: boolean;
  hasIronOverload: boolean;
  onAnticoagulants: boolean;
  onCancerTreatment: boolean;
  hasEpilepsy: boolean;
  hasSevereMentalSymptoms: boolean;
  hasSelfHarmRisk: boolean;
  hasSupplementAdverseHistory: boolean;
  hasDiabetes: boolean;
  hasThyroidDisease: boolean;
  hasHeartDisease: boolean;
  onPsychiatricMeds: boolean;
  hasAutoimmune: boolean;
  hasSurgeryPlanned: boolean;
  hasEatingDisorder: boolean;
  hasGout: boolean;
}

export interface ProteinProduct {
  id: string;
  title: string;
  url: string;
  proteinPerServingG: number;
  servingSizeG: number;
}

export interface ProteinPlan {
  targetProteinG: number;
  estimatedFoodProteinG: number;
  supplementProteinG: number;
  scoopsNeeded: number;
  productUsed: ProteinProduct;
}

export interface SupplementSuggestion {
  category: SupplementCategory;
  label: string;
  purpose: string;
  timing: TimeSlot[];
  caution?: string;
  requiresLabCheck: boolean;
  score: number;
  /** 1日の推奨量（参考値） */
  dailyDose?: string;
  /** 推奨品質・形態 */
  quality?: string;
  /** 飲み方の詳細 */
  howToTake?: string;
}

export interface DailyChecklist {
  date: string; // YYYY-MM-DD
  proteinDone: boolean;
  slots: Record<TimeSlot, boolean>;
  symptomScores: Partial<Record<SymptomTag, number>>; // 1-5
  note?: string;
  /** 酒を飲まなかった（または減らした） */
  alcoholAbstained?: boolean;
  /** タバコを吸わなかった（または減らした） */
  tobaccoAbstained?: boolean;
}

export interface DailyLog {
  date: string;
  checklist: DailyChecklist;
  completionRate: number;
}

export interface WeeklySummary {
  weekStartDate: string;
  achievementRate: number;
  streakDays: number;
  symptomTrends: Partial<Record<SymptomTag, number[]>>;
  reflection?: string;
}

export interface ReferenceBook {
  id: string;
  title: string;
  url: string;
  tag: string;
}

export interface IHerbProduct {
  id: string;
  category: SupplementCategory;
  title: string;
  url: string;
  proteinPerServingG?: number;
  servingSizeG?: number;
  useForScoops?: boolean;
  requiresLabCheck?: boolean;
}

export interface SeedContent {
  amazon: {
    authorPage: string;
    books: ReferenceBook[];
  };
  iherb: {
    referralCode: string;
    referralMode: string;
    note: string;
    products: IHerbProduct[];
  };
  blog?: {
    title: string;
    url: string;
    description: string;
  };
}
