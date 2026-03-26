import { SymptomTag, SupplementCategory } from '../types';

export interface SymptomInfo {
  tag: SymptomTag;
  label: string;
  group: string;
}

export const symptomList: SymptomInfo[] = [
  { tag: 'fatigue', label: '疲れやすい', group: 'エネルギー' },
  { tag: 'morning_difficulty', label: '朝起きられない', group: 'エネルギー' },
  { tag: 'depression', label: '気分の落ち込み', group: 'メンタル' },
  { tag: 'anxiety', label: '不安感', group: 'メンタル' },
  { tag: 'irritability', label: 'イライラ', group: 'メンタル' },
  { tag: 'poor_concentration', label: '集中力低下', group: '認知' },
  { tag: 'insomnia', label: '眠れない', group: '睡眠' },
  { tag: 'brain_fog', label: '頭がぼーっとする', group: '認知' },
  { tag: 'cold_sensitivity', label: '冷え', group: '体調' },
  { tag: 'postmeal_sleepiness', label: '食後に眠い', group: 'エネルギー' },
  { tag: 'digestive_issues', label: '胃腸の不調', group: '体調' },
  { tag: 'pms', label: 'PMS', group: '女性' },
  { tag: 'heavy_period', label: '生理が重い', group: '女性' },
  { tag: 'muscle_weakness', label: '筋力不足', group: '体調' },
  { tag: 'slow_recovery', label: '回復が遅い', group: '体調' },
  { tag: 'skin_issues', label: '肌荒れ', group: '外見' },
  { tag: 'hair_loss', label: '抜け毛', group: '外見' },
  { tag: 'adhd_tendency', label: 'ADHD傾向（自己申告/診断済み）', group: '特性' },
  { tag: 'asd_tendency', label: 'ASD傾向（自己申告/診断済み）', group: '特性' },
  { tag: 'orthostatic_dysregulation', label: '起立性調節障害（OD）傾向', group: '体調' },
  { tag: 'postpartum', label: '産後の不調', group: '女性' },
  { tag: 'ice_craving', label: '氷を食べたくなる（氷食症）', group: '体調' },
  { tag: 'child_developmental_delay', label: '発達の遅れ（小児）', group: '小児・発達' },
  { tag: 'child_hyperactivity', label: '落ち着きがない（小児）', group: '小児・発達' },
  { tag: 'child_speech_delay', label: '言葉が遅い（小児）', group: '小児・発達' },
  { tag: 'child_emotional_instability', label: '癇癪・感情の不安定（小児）', group: '小児・発達' },
  { tag: 'child_picky_eating', label: '偏食・少食（小児）', group: '小児・発達' },
];

export const symptomLabelMap: Record<SymptomTag, string> = Object.fromEntries(
  symptomList.map((s) => [s.tag, s.label])
) as Record<SymptomTag, string>;
