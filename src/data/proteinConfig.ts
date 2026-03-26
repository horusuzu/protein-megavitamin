import { ActivityLevel, DietTendency } from '../types';

/**
 * プロテイン計算用の設定ファイル
 * ここを編集するとプロテイン目標量の計算ルールを変更できます
 */

export const proteinPerKg: Record<ActivityLevel, number> = {
  sedentary: 1.0,
  standard: 1.2,
  active: 1.6,
};

/** 食事から摂れているたんぱく質のざっくり推定値(g) */
export const estimatedFoodProtein: Record<DietTendency, number> = {
  low: 30,
  normal: 50,
  high: 70,
};

export const activityLevelLabels: Record<ActivityLevel, string> = {
  sedentary: 'あまり動かない',
  standard: '普通',
  active: 'よく動く・運動習慣あり',
};

export const dietTendencyLabels: Record<DietTendency, string> = {
  low: '少ない（肉・魚をあまり食べない）',
  normal: '普通',
  high: '多い（肉・魚・卵を毎食しっかり）',
};

/**
 * 推奨食事ガイド（ブログの記述をもとにした参考値）
 * ここを編集すると食事の目安表示を変更できます
 */
export const dailyDietGuide = {
  meatG: 200,
  eggs: 3,
  description: '肉 200g/日 + 卵 3個/日',
  note: '高タンパク/低糖質食が基本。プロテインは食事で足りない分を補う位置づけ。',
};
