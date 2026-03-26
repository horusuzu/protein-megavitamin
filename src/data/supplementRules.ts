import { SymptomTag, SupplementCategory, TimeSlot } from '../types';

export interface SupplementRule {
  category: SupplementCategory;
  label: string;
  purpose: string;
  timing: TimeSlot[];
  caution?: string;
  requiresLabCheck: boolean;
  /** 1日の参考用量 */
  dailyDose: string;
  /** 推奨品質・形態 */
  quality: string;
  /** 飲み方の詳細 */
  howToTake: string;
}

export const supplementInfo: Record<SupplementCategory, SupplementRule> = {
  protein: {
    category: 'protein',
    label: 'プロテイン',
    purpose: 'たんぱく質補給の基本',
    timing: ['morning', 'noon', 'evening'],
    requiresLabCheck: false,
    dailyDose: '20g × 2回/日（計40g）',
    quality: 'ホエイプロテイン（WPC or WPI）。人工甘味料不使用が望ましい',
    howToTake: '水または牛乳200mlに20gを溶かして飲む。食事の30分前または間食として。朝と夕が基本',
  },
  protein_routine: {
    category: 'protein_routine',
    label: 'プロテイン（就寝前ルーティン）',
    purpose: '睡眠前のたんぱく質補給',
    timing: ['bedtime'],
    requiresLabCheck: false,
    dailyDose: '10〜20g × 1回',
    quality: 'ホエイまたはカゼインプロテイン',
    howToTake: '就寝30分〜1時間前に飲む。不眠がある場合に推奨',
  },
  vitamin_c: {
    category: 'vitamin_c',
    label: 'ビタミンC',
    purpose: '抗酸化・免疫・コラーゲン合成サポート候補',
    timing: ['morning', 'noon', 'evening'],
    requiresLabCheck: false,
    dailyDose: '1000mg × 3回/日（計3000mg）',
    quality: 'アスコルビン酸。NOW Foods C-1000等。カプセルまたはタブレット',
    howToTake: '水溶性のため1日3回に分けて食後に。一度に大量摂取するとお腹が緩くなる場合あり',
  },
  vitamin_d3: {
    category: 'vitamin_d3',
    label: 'ビタミンD3',
    purpose: '免疫・骨・気分サポート候補',
    timing: ['morning'],
    requiresLabCheck: false,
    dailyDose: '2000〜5000IU × 1回/日',
    quality: 'D3（コレカルシフェロール）。オイルベースのソフトジェルが吸収◎',
    howToTake: '脂溶性のため食事と一緒に朝1回。K2との併用が推奨される場合あり',
  },
  vitamin_b_complex: {
    category: 'vitamin_b_complex',
    label: 'ビタミンB群（B50コンプレックス）',
    purpose: 'エネルギー代謝・集中サポート候補',
    timing: ['morning', 'noon'],
    requiresLabCheck: false,
    dailyDose: 'B50 × 1〜2回/日',
    quality: 'B50コンプレックス。NOW Foods B-50等。各B群が50mg/50mcg含有のもの',
    howToTake: '朝食後に1カプセル。必要に応じて昼にもう1カプセル。尿が黄色くなるが正常',
  },
  vitamin_b12_candidate: {
    category: 'vitamin_b12_candidate',
    label: 'ビタミンB12',
    purpose: '造血・神経サポート候補',
    timing: ['morning'],
    requiresLabCheck: false,
    dailyDose: '1000〜5000mcg × 1回/日',
    quality: 'メチルコバラミン（活性型）。舌下タブレットが吸収◎',
    howToTake: '朝、舌下で溶かして吸収。B群と併用推奨',
  },
  magnesium: {
    category: 'magnesium',
    label: 'マグネシウム',
    purpose: '睡眠・リラックス・筋肉サポート候補',
    timing: ['evening', 'bedtime'],
    requiresLabCheck: false,
    dailyDose: '元素Mg 100〜400mg/日 ＋ 経皮吸収（入浴）',
    quality: 'グリシン酸Mg・クエン酸Mg・タウリン酸Mg。酸化Mgは吸収率が低い',
    howToTake: '夕食後〜就寝前に。お腹が緩くなる場合は減量。エプソムソルト＋死海ソルト入浴で経皮補充も有効',
  },
  zinc: {
    category: 'zinc',
    label: '亜鉛',
    purpose: '免疫・肌・味覚サポート候補',
    timing: ['evening'],
    requiresLabCheck: false,
    dailyDose: '15〜30mg × 1回/日',
    quality: 'グルコン酸亜鉛・ピコリン酸亜鉛。プロマック（処方薬）も選択肢',
    howToTake: '夕食後に1回。銅との拮抗があるため長期摂取時は銅含有のものを選ぶか交互摂取',
  },
  omega_3: {
    category: 'omega_3',
    label: 'オメガ3（EPA/DHA）',
    purpose: '脳・炎症バランスサポート候補',
    timing: ['morning', 'evening'],
    requiresLabCheck: false,
    dailyDose: 'EPA+DHA合計 1000〜2000mg/日',
    quality: 'トリグリセリド型（TG型）の高純度フィッシュオイル。IFOS認証品が望ましい',
    howToTake: '脂溶性のため食事と一緒に。朝・夕の2回に分けて。冷蔵保存推奨',
  },
  iron_candidate: {
    category: 'iron_candidate',
    label: '鉄',
    purpose: '貧血傾向がある場合の候補（検査推奨）',
    timing: ['evening'],
    caution:
      '鉄は過剰摂取のリスクがあります。必ず血液検査（フェリチン値）で確認の上、医師・薬剤師にご相談ください。',
    requiresLabCheck: true,
    dailyDose: 'サプリ: Fe36mg/日で開始 → フェリチン値で調整。処方: フェロミア1〜2T/日',
    quality: 'キレート鉄（ビスグリシン酸鉄）が胃への負担少。NOW Foods Iron 36mg等',
    howToTake: '食後にビタミンCと同時摂取で吸収促進。お茶・コーヒーとは2時間あける。フェリチン150以上で減量',
  },
  niacinamide: {
    category: 'niacinamide',
    label: 'ナイアシンアミド',
    purpose: 'メンタル・肌・エネルギーサポート候補',
    timing: ['morning', 'noon', 'evening'],
    caution:
      'ブログでは段階的な増量が推奨されています。体調を見ながら少量から始めてください。',
    requiresLabCheck: false,
    dailyDose: '500mg × 1回から開始 → 1000mg × 3回/日（計3000mg）まで段階的に増量',
    quality: 'ナイアシンアミド（ニコチンアミド）。フラッシュフリー。NOW Foods Niacinamide 500mg等',
    howToTake: '水溶性のため1日3回に分けて食後に。×1（500mg×1）→×3（500mg×3）→×6（1000mg×3）と段階的に増量。ビタミンCと同時摂取推奨',
  },
};

export interface SymptomSupplementMapping {
  symptom: SymptomTag;
  categories: { category: SupplementCategory; score: number }[];
}

export const symptomSupplementRules: SymptomSupplementMapping[] = [
  {
    symptom: 'fatigue',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'vitamin_b_complex', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'iron_candidate', score: 5 },
    ],
  },
  {
    symptom: 'morning_difficulty',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'iron_candidate', score: 5 },
    ],
  },
  {
    symptom: 'depression',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'vitamin_b_complex', score: 8 },
      { category: 'magnesium', score: 7 },
      { category: 'omega_3', score: 7 },
      { category: 'vitamin_c', score: 6 },
    ],
  },
  {
    symptom: 'anxiety',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'niacinamide', score: 8 },
      { category: 'magnesium', score: 8 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'vitamin_c', score: 6 },
      { category: 'omega_3', score: 6 },
    ],
  },
  {
    symptom: 'irritability',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'niacinamide', score: 9 },
      { category: 'magnesium', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'iron_candidate', score: 5 },
    ],
  },
  {
    symptom: 'poor_concentration',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 8 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'vitamin_c', score: 6 },
      { category: 'magnesium', score: 6 },
    ],
  },
  {
    symptom: 'insomnia',
    categories: [
      { category: 'magnesium', score: 10 },
      { category: 'protein_routine', score: 7 },
    ],
  },
  {
    symptom: 'brain_fog',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'iron_candidate', score: 5 },
    ],
  },
  {
    symptom: 'cold_sensitivity',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'iron_candidate', score: 8 },
      { category: 'vitamin_b12_candidate', score: 6 },
    ],
  },
  {
    symptom: 'postmeal_sleepiness',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'vitamin_b_complex', score: 6 },
    ],
  },
  {
    symptom: 'digestive_issues',
    categories: [
      { category: 'protein', score: 7 },
      { category: 'zinc', score: 6 },
    ],
  },
  {
    symptom: 'pms',
    categories: [
      { category: 'magnesium', score: 9 },
      { category: 'vitamin_b_complex', score: 8 },
      { category: 'iron_candidate', score: 6 },
    ],
  },
  {
    symptom: 'heavy_period',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'iron_candidate', score: 9 },
      { category: 'vitamin_b12_candidate', score: 6 },
    ],
  },
  {
    symptom: 'muscle_weakness',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'magnesium', score: 7 },
      { category: 'vitamin_d3', score: 6 },
    ],
  },
  {
    symptom: 'slow_recovery',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'vitamin_c', score: 8 },
      { category: 'magnesium', score: 6 },
    ],
  },
  {
    symptom: 'skin_issues',
    categories: [
      { category: 'protein', score: 8 },
      { category: 'zinc', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'omega_3', score: 6 },
    ],
  },
  {
    symptom: 'hair_loss',
    categories: [
      { category: 'protein', score: 9 },
      { category: 'iron_candidate', score: 8 },
      { category: 'zinc', score: 7 },
    ],
  },
  {
    symptom: 'adhd_tendency',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'iron_candidate', score: 9 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'magnesium', score: 7 },
    ],
  },
  {
    symptom: 'asd_tendency',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'magnesium', score: 7 },
      { category: 'vitamin_c', score: 6 },
    ],
  },
  {
    symptom: 'orthostatic_dysregulation',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'vitamin_c', score: 8 },
      { category: 'magnesium', score: 6 },
    ],
  },
  {
    symptom: 'postpartum',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'niacinamide', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'zinc', score: 6 },
      { category: 'vitamin_b_complex', score: 6 },
    ],
  },
  {
    symptom: 'ice_craving',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'vitamin_c', score: 6 },
    ],
  },
  // ── 小児・発達 ──
  {
    symptom: 'child_developmental_delay',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'magnesium', score: 7 },
      { category: 'zinc', score: 6 },
    ],
  },
  {
    symptom: 'child_hyperactivity',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'magnesium', score: 8 },
      { category: 'omega_3', score: 8 },
      { category: 'vitamin_c', score: 7 },
      { category: 'vitamin_b_complex', score: 7 },
    ],
  },
  {
    symptom: 'child_speech_delay',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'iron_candidate', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'omega_3', score: 8 },
      { category: 'zinc', score: 7 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'vitamin_c', score: 6 },
    ],
  },
  {
    symptom: 'child_emotional_instability',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'niacinamide', score: 9 },
      { category: 'iron_candidate', score: 9 },
      { category: 'magnesium', score: 8 },
      { category: 'omega_3', score: 7 },
      { category: 'vitamin_c', score: 7 },
      { category: 'vitamin_b_complex', score: 6 },
    ],
  },
  {
    symptom: 'child_picky_eating',
    categories: [
      { category: 'protein', score: 10 },
      { category: 'zinc', score: 9 },
      { category: 'iron_candidate', score: 8 },
      { category: 'vitamin_b_complex', score: 7 },
      { category: 'vitamin_c', score: 6 },
    ],
  },
];
