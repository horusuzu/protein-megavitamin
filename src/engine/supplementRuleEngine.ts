import { SymptomTag, SupplementCategory, SupplementSuggestion, SafetyFlags } from '../types';
import { symptomSupplementRules, supplementInfo } from '../data/supplementRules';
import { canSuggestIron } from './safetyGate';

/**
 * 症状タグからサプリ候補を生成するルールエンジン
 */
export function generateSupplementSuggestions(
  symptoms: SymptomTag[],
  safetyFlags: SafetyFlags
): SupplementSuggestion[] {
  // カテゴリごとのスコアを集計
  const scoreMap = new Map<SupplementCategory, number>();

  for (const symptom of symptoms) {
    const rule = symptomSupplementRules.find((r) => r.symptom === symptom);
    if (!rule) continue;

    for (const { category, score } of rule.categories) {
      const current = scoreMap.get(category) || 0;
      scoreMap.set(category, current + score);
    }
  }

  // 鉄の安全ガード
  if (!canSuggestIron(safetyFlags)) {
    scoreMap.delete('iron_candidate');
  }

  // 鉄が候補にあっても、貧血系の症状がない場合は除外
  const ironRelatedSymptoms: SymptomTag[] = [
    'heavy_period',
    'cold_sensitivity',
    'fatigue',
    'hair_loss',
    'brain_fog',
    'morning_difficulty',
  ];
  const hasIronRelated = symptoms.some((s) => ironRelatedSymptoms.includes(s));
  if (!hasIronRelated) {
    scoreMap.delete('iron_candidate');
  }

  // SupplementSuggestionに変換
  const suggestions: SupplementSuggestion[] = [];
  for (const [category, score] of scoreMap.entries()) {
    const info = supplementInfo[category];
    if (!info) continue;

    suggestions.push({
      category,
      label: info.label,
      purpose: info.purpose,
      timing: info.timing,
      caution: info.caution,
      requiresLabCheck: info.requiresLabCheck,
      score,
      dailyDose: info.dailyDose,
      quality: info.quality,
      howToTake: info.howToTake,
    });
  }

  // スコア降順でソート
  suggestions.sort((a, b) => b.score - a.score);

  return suggestions;
}
