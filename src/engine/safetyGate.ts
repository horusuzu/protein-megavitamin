import { SafetyFlags, UserProfile } from '../types';

/**
 * 安全ガード: 危険フラグの判定
 * ひとつでもtrueなら数値提案を停止し、受診推奨を表示
 */
export function evaluateSafetyFlags(profile: UserProfile, flags: SafetyFlags): boolean {
  return (
    flags.isUnder18 ||
    flags.isPregnantOrNursing ||
    flags.hasKidneyDisease ||
    flags.hasLiverDisease ||
    flags.hasIronOverload ||
    flags.onAnticoagulants ||
    flags.onCancerTreatment ||
    flags.hasEpilepsy ||
    flags.hasSevereMentalSymptoms ||
    flags.hasSelfHarmRisk ||
    flags.hasSupplementAdverseHistory ||
    flags.hasDiabetes ||
    flags.hasThyroidDisease ||
    flags.hasHeartDisease ||
    flags.onPsychiatricMeds ||
    flags.hasAutoimmune ||
    flags.hasSurgeryPlanned ||
    flags.hasEatingDisorder ||
    flags.hasGout
  );
}

export function getActiveWarnings(flags: SafetyFlags): string[] {
  const warnings: string[] = [];
  if (flags.isUnder18) warnings.push('18歳未満');
  if (flags.isPregnantOrNursing) warnings.push('妊娠中・授乳中');
  if (flags.hasKidneyDisease) warnings.push('腎疾患');
  if (flags.hasLiverDisease) warnings.push('肝疾患');
  if (flags.hasIronOverload) warnings.push('鉄過剰・ヘモクロマトーシス既往');
  if (flags.onAnticoagulants) warnings.push('抗凝固薬を使用中');
  if (flags.onCancerTreatment) warnings.push('がん治療中');
  if (flags.hasEpilepsy) warnings.push('てんかん既往');
  if (flags.hasSevereMentalSymptoms) warnings.push('重い精神症状');
  if (flags.hasSelfHarmRisk) warnings.push('自傷・希死念慮');
  if (flags.hasSupplementAdverseHistory) warnings.push('サプリ等で体調悪化歴あり');
  if (flags.hasDiabetes) warnings.push('糖尿病');
  if (flags.hasThyroidDisease) warnings.push('甲状腺疾患');
  if (flags.hasHeartDisease) warnings.push('心疾患');
  if (flags.onPsychiatricMeds) warnings.push('精神科の薬を服用中');
  if (flags.hasAutoimmune) warnings.push('自己免疫疾患');
  if (flags.hasSurgeryPlanned) warnings.push('手術を控えている');
  if (flags.hasEatingDisorder) warnings.push('摂食障害');
  if (flags.hasGout) warnings.push('痛風・高尿酸血症');
  return warnings;
}

/** 鉄の提案が許可されるか */
export function canSuggestIron(flags: SafetyFlags): boolean {
  if (evaluateSafetyFlags({} as any, flags)) return false;
  if (flags.hasIronOverload) return false;
  return true;
}

export const SAFETY_MESSAGE =
  '医師・薬剤師・管理栄養士などの専門家に確認してください';

export const DISCLAIMER =
  'このアプリは医療行為・診断・治療を目的としたものではありません。栄養や習慣化に関する教育・記録・サポートツールです。体調に不安がある場合は必ず専門家にご相談ください。';

export function createDefaultSafetyFlags(): SafetyFlags {
  return {
    isUnder18: false,
    isPregnantOrNursing: false,
    hasKidneyDisease: false,
    hasLiverDisease: false,
    hasIronOverload: false,
    onAnticoagulants: false,
    onCancerTreatment: false,
    hasEpilepsy: false,
    hasSevereMentalSymptoms: false,
    hasSelfHarmRisk: false,
    hasSupplementAdverseHistory: false,
    hasDiabetes: false,
    hasThyroidDisease: false,
    hasHeartDisease: false,
    onPsychiatricMeds: false,
    hasAutoimmune: false,
    hasSurgeryPlanned: false,
    hasEatingDisorder: false,
    hasGout: false,
  };
}
