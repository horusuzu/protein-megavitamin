import { SymptomTag } from '../types';

/**
 * 症状ごとの「理想の未来」テンプレート
 * ユーザーが自分の目標をイメージしやすくするための参考例
 */
export interface GoalTemplate {
  symptom: SymptomTag;
  currentPain: string;
  idealFuture: string;
  /** ブログの改善事例に基づく期待タイムライン */
  estimatedTimeframe: string;
  encouragement: string;
}

export const goalTemplates: GoalTemplate[] = [
  {
    symptom: 'fatigue',
    currentPain: '常にだるい、すぐ疲れる、休んでも回復しない',
    idealFuture: '朝からエネルギーに満ちて、1日を活動的に過ごせる自分',
    estimatedTimeframe: 'プロテイン開始から2〜4週間で変化を感じる方が多い',
    encouragement: 'まずはプロテインを毎日飲むことから。たんぱく質が体のエネルギーの土台です',
  },
  {
    symptom: 'morning_difficulty',
    currentPain: '朝起きられない、目覚まし何個鳴らしても起きられない',
    idealFuture: '自然に目が覚めて、スッキリ1日をスタートできる自分',
    estimatedTimeframe: '鉄＋プロテインで2〜3ヶ月で改善する方が多い',
    encouragement: '朝の辛さは栄養不足のサインかもしれません。フェリチン値を確認してみましょう',
  },
  {
    symptom: 'depression',
    currentPain: '気分が落ち込む、何をしても楽しくない、やる気が出ない',
    idealFuture: '好きなことを楽しめて、前向きに過ごせる自分',
    estimatedTimeframe: 'プロテイン＋ナイアシンアミド3ヶ月で70〜80%の方が改善',
    encouragement: 'メンタルの不調は脳の栄養不足と関連していることがあります',
  },
  {
    symptom: 'anxiety',
    currentPain: '不安で落ち着かない、心臓がドキドキする、心配が止まらない',
    idealFuture: '穏やかで安定した気持ちで日々を過ごせる自分',
    estimatedTimeframe: 'Mg＋ナイアシンアミドで数週間〜3ヶ月',
    encouragement: '30年来のパニック障害が改善した事例もあります。諦めないで',
  },
  {
    symptom: 'irritability',
    currentPain: 'すぐイライラする、怒りっぽい、家族にあたってしまう',
    idealFuture: '穏やかに人と接することができ、自分も周りも笑顔でいられる自分',
    estimatedTimeframe: 'プロテイン＋鉄＋ナイアシンアミドで1〜3ヶ月',
    encouragement: 'イライラは「心の問題」ではなく栄養不足の可能性があります',
  },
  {
    symptom: 'poor_concentration',
    currentPain: '集中できない、仕事が進まない、すぐ気が散る',
    idealFuture: 'やるべきことに集中でき、効率よく物事を進められる自分',
    estimatedTimeframe: 'プロテイン＋B群＋オメガ3で1〜2ヶ月',
    encouragement: '脳の60%は脂質、残りはタンパク質。脳に栄養を届けましょう',
  },
  {
    symptom: 'insomnia',
    currentPain: '夜眠れない、何度も目が覚める、眠りが浅い',
    idealFuture: 'ベッドに入ったらスッと眠れ、朝まで熟睡できる自分',
    estimatedTimeframe: 'Mg入浴＋経口Mgで数週間',
    encouragement: 'マグネシウムは「抗ストレスミネラル」。入浴での経皮吸収もおすすめです',
  },
  {
    symptom: 'brain_fog',
    currentPain: '頭にモヤがかかったよう、考えがまとまらない',
    idealFuture: 'クリアな頭で思考でき、判断力に自信が持てる自分',
    estimatedTimeframe: 'プロテイン＋オメガ3で1〜3ヶ月',
    encouragement: 'ブレインフォグは鉄タンパク不足の代表的なサインです',
  },
  {
    symptom: 'cold_sensitivity',
    currentPain: '手足が冷たい、冬が辛い、冷え性で体調を崩しやすい',
    idealFuture: '冬でも手足がぽかぽか、寒さに強い体の自分',
    estimatedTimeframe: '鉄＋プロテインで3〜6ヶ月',
    encouragement: '冷えは鉄不足のサイン。フェリチン150で「冬でも冷えなくなった」という声も',
  },
  {
    symptom: 'postmeal_sleepiness',
    currentPain: '食後にすぐ眠くなる、午後の仕事ができない',
    idealFuture: '食後も活動的に過ごせ、午後も集中力が続く自分',
    estimatedTimeframe: '高タンパク/低糖質食で数日〜2週間',
    encouragement: '食後の眠気は血糖値の乱高下が原因。たんぱく質を先に食べましょう',
  },
  {
    symptom: 'digestive_issues',
    currentPain: 'お腹の調子が悪い、便秘や下痢を繰り返す',
    idealFuture: '毎日スッキリ快適なお腹で過ごせる自分',
    estimatedTimeframe: 'Mg＋亜鉛で数週間',
    encouragement: '便秘はMg不足のサインかもしれません。経口＋入浴のダブルアプローチを',
  },
  {
    symptom: 'pms',
    currentPain: '生理前のイライラ・落ち込み・体のだるさが辛い',
    idealFuture: '生理周期に左右されず、毎日安定して過ごせる自分',
    estimatedTimeframe: 'Mg＋B群＋鉄で2〜3周期',
    encouragement: 'PMSは栄養介入で大きく改善できる可能性があります',
  },
  {
    symptom: 'heavy_period',
    currentPain: '生理の出血が多い、レバー状の塊が出る、貧血気味',
    idealFuture: '経血量が適正で、生理中も普通に過ごせる自分',
    estimatedTimeframe: '鉄＋C＋ビタミンK2で3〜6ヶ月',
    encouragement: '過多月経はフェリチンを下げる大きな原因。ビタミンKの併用も検討を',
  },
  {
    symptom: 'skin_issues',
    currentPain: '肌荒れ、ニキビ、乾燥、かゆみが治らない',
    idealFuture: 'きれいで健やかな肌で、自信を持てる自分',
    estimatedTimeframe: 'プロテイン＋亜鉛＋Cで1〜3ヶ月',
    encouragement: '肌はタンパク質でできています。内側からのケアが大切です',
  },
  {
    symptom: 'hair_loss',
    currentPain: '抜け毛が増えた、髪が薄くなってきた',
    idealFuture: 'ハリとコシのある健康な髪で過ごせる自分',
    estimatedTimeframe: '鉄＋プロテイン＋亜鉛で3〜6ヶ月',
    encouragement: '髪はケラチン（タンパク質）と鉄・亜鉛で作られます',
  },
  {
    symptom: 'adhd_tendency',
    currentPain: '落ち着きがない、忘れ物が多い、衝動的な行動',
    idealFuture: '落ち着いて行動でき、集中力を発揮できる自分',
    estimatedTimeframe: 'プロテイン＋鉄＋ナイアシンアミドで3〜6ヶ月',
    encouragement: 'ADHD傾向は鉄タンパク不足と深く関連しているケースが報告されています',
  },
  {
    symptom: 'orthostatic_dysregulation',
    currentPain: '朝起きられない、立ちくらみ、学校/仕事に行けない',
    idealFuture: '朝スッキリ起きて、毎日学校や仕事に通える自分',
    estimatedTimeframe: 'プロテイン＋鉄＋ナイアシンアミドで3〜6ヶ月',
    encouragement: 'ODの多くは鉄タンパク不足。ブログには多数の改善事例があります',
  },
  {
    symptom: 'postpartum',
    currentPain: '産後のイライラ、体力低下、気力がない',
    idealFuture: '子育てを楽しめるエネルギーと穏やかな気持ちの自分',
    estimatedTimeframe: 'プロテイン＋鉄で2〜3ヶ月',
    encouragement: '出産で大量の鉄を失います。産後の不調は鉄タンパク補充で改善する方が多い',
  },
  {
    symptom: 'ice_craving',
    currentPain: '氷をガリガリ食べたくなる、異食症',
    idealFuture: '氷への渇望がなくなり、正常な食欲の自分',
    estimatedTimeframe: '鉄補充で数週間〜1ヶ月',
    encouragement: '氷食症は重度の鉄欠乏のサイン。すぐにフェリチン値を確認しましょう',
  },
  // ── 小児・発達 ──
  {
    symptom: 'child_developmental_delay',
    currentPain: '同年齢の子と比べて発達が遅い、できることが少ない',
    idealFuture: 'その子のペースで着実に成長し、新しいことができるようになっていく',
    estimatedTimeframe: 'プロテイン＋鉄＋ナイアシンアミドで3〜6ヶ月で変化が見える方が多い',
    encouragement: '発達の遅れは栄養不足が背景にあるケースが多く報告されています。まずたんぱく質と鉄から',
  },
  {
    symptom: 'child_hyperactivity',
    currentPain: 'じっとしていられない、授業中に立ち歩く、常に動いている',
    idealFuture: '必要な場面で落ち着いて座っていられ、集中できるようになる',
    estimatedTimeframe: 'プロテイン＋鉄＋Mg＋ナイアシンアミドで2〜4ヶ月',
    encouragement: '落ち着きのなさは鉄タンパク不足と関連するケースが多数報告されています',
  },
  {
    symptom: 'child_speech_delay',
    currentPain: '言葉が出ない・少ない、同年齢の子より話せない',
    idealFuture: '言葉が増え、自分の気持ちを伝えられるようになる',
    estimatedTimeframe: 'プロテイン＋鉄＋オメガ3で3〜6ヶ月で言葉が増える報告あり',
    encouragement: '脳の発達にはたんぱく質・鉄・DHAが必須。ブログでも改善事例が多数あります',
  },
  {
    symptom: 'child_emotional_instability',
    currentPain: 'すぐ癇癪を起こす、泣き叫ぶ、感情のコントロールが難しい',
    idealFuture: '感情が安定し、穏やかに過ごせる時間が増える',
    estimatedTimeframe: 'プロテイン＋鉄＋ナイアシンアミド＋Mgで2〜4ヶ月',
    encouragement: '癇癪は「わがまま」ではなく栄養不足の可能性。鉄タンパク補充で落ち着く子が多い',
  },
  {
    symptom: 'child_picky_eating',
    currentPain: '決まったものしか食べない、食が細い、食事に時間がかかる',
    idealFuture: '食べられるものが増え、食事を楽しめるようになる',
    estimatedTimeframe: '亜鉛＋プロテインで1〜3ヶ月で食欲改善の報告あり',
    encouragement: '偏食は亜鉛不足で味覚が鈍っている可能性。亜鉛補充で「食べられるようになった」という声も',
  },
];
