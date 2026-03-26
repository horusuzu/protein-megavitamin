/**
 * 藤川徳美氏のアメブロ（精神科医こてつ名誉院長のブログ）から
 * 抽出した栄養療法プロトコルの参考情報
 *
 * 出典: https://ameblo.jp/kotetsutokumi/
 *
 * ⚠ 注意: これは教育・参考目的の情報であり、医療行為ではありません。
 * 実践する場合は必ず医師・薬剤師・管理栄養士にご相談ください。
 * 本データは書籍本文の転載ではなく、ブログ公開情報の要約です。
 */

export interface NutrientProtocol {
  id: string;
  nutrient: string;
  /** ブログで言及されている一般的な用量（参考値） */
  referenceDose?: string;
  /** タイミング */
  timing?: string;
  /** 注意事項 */
  cautions: string[];
  /** 出典記事 */
  sourceArticles: string[];
}

export interface SymptomProtocol {
  id: string;
  symptomLabel: string;
  /** ブログで言及されている基本プロトコル概要 */
  protocolSummary: string;
  /** 関連栄養素 */
  nutrients: string[];
  /** 検査推奨項目 */
  labTests: string[];
  /** 出典記事 */
  sourceArticles: string[];
}

/**
 * 栄養素ごとの参考プロトコル
 */
export const nutrientProtocols: NutrientProtocol[] = [
  {
    id: 'protein',
    nutrient: 'プロテイン',
    referenceDose: '成人: 20g×2回/日、小児: 3〜10g×2回/日',
    timing: '朝・夕（食事と別でも可）',
    cautions: [
      '腎疾患のある方は必ず医師に相談',
      '高タンパク/低糖質食との併用が推奨されている',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958806356.html',
      'https://ameblo.jp/kotetsutokumi/entry-12958365123.html',
    ],
  },
  {
    id: 'iron',
    nutrient: '鉄',
    referenceDose:
      '成人女性: Fe36(サプリ)で開始 → フェリチン150未満ならフェロミア2T追加 / 小児: Fe27で開始 → インクレミン追加',
    timing: '食後（ビタミンCと同時摂取で吸収向上）',
    cautions: [
      'フェリチン値の測定が必須（初回3ヶ月後、以降6ヶ月毎）',
      'フェリチン150以上で減量',
      '鉄過剰・ヘモクロマトーシス既往は禁忌',
      '男児の鉄不足は発達障害と関連する可能性が指摘されている',
      '成長期の子どもは身長の伸びが止まるまで継続の考え方',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958806356.html',
      'https://ameblo.jp/kotetsutokumi/entry-12959247004.html',
    ],
  },
  {
    id: 'niacinamide',
    nutrient: 'ナイアシンアミド',
    referenceDose: '3000mg/日（分三: 1000mg×3回）',
    timing: '朝・昼・夕（水溶性のため分割摂取）',
    cautions: [
      '分子量が最も小さく必要量が最も多いビタミンの一つ',
      'ビタミンCとの同時摂取が推奨されている',
      '段階的に増量する方法が多い（×1→×3→×6）',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959664730.html',
    ],
  },
  {
    id: 'vitamin_c',
    nutrient: 'ビタミンC',
    referenceDose: '3000mg/日（1000mg×3回）',
    timing: '朝・昼・夕（水溶性のため分割摂取）',
    cautions: [
      'ナイアシンアミドと同様、分子量が小さく必要量が多い',
      '鉄の吸収を促進する',
      'コラーゲン合成に必要（タンパク質+鉄+ビタミンC）',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959664730.html',
    ],
  },
  {
    id: 'magnesium',
    nutrient: 'マグネシウム',
    referenceDose: 'Mg100（サプリ）＋経皮吸収（入浴）',
    timing: '夕方〜就寝前',
    cautions: [
      'お腹が緩くなる場合は減量または経皮吸収に切り替え',
      '経皮: 死海ソルト200ml×3＋エプソムソルト×6の入浴',
      'エプソムソルト併用で温まりやすい',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12957822055.html',
    ],
  },
  {
    id: 'b_complex',
    nutrient: 'ビタミンB群（B50コンプレックス）',
    referenceDose: 'B50（1日1〜2回）',
    timing: '朝・昼',
    cautions: [
      'ピロール尿症の場合は特に重要',
      'B群は尿が黄色くなるが正常な反応',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959354060.html',
    ],
  },
  {
    id: 'zinc',
    nutrient: '亜鉛（プロマック）',
    referenceDose: 'プロマック1T/日',
    timing: '食後',
    cautions: [
      'ピロール尿症の場合はB50と併用',
      '味覚障害・肌荒れにも関連',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959354060.html',
    ],
  },
  {
    id: 'good_oil',
    nutrient: '良い油',
    referenceDose: 'MCTオイル（非加熱）、バター・ラード（加熱用）',
    timing: '食事時',
    cautions: [
      'MCTオイルパウダーはプロテインに混ぜられる',
      'オリーブオイルは遮光瓶入りの本物を短期間で使い切る',
      'マーガリン・ショートニングは避ける',
      '一般的な植物油は避ける',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958477909.html',
    ],
  },
  {
    id: 'good_salt',
    nutrient: '良い塩',
    referenceDose: 'ぬちまーす 5g/日（お茶に混ぜて朝飲む）',
    timing: '毎朝',
    cautions: [
      '推奨: ぬちまーす、雪塩、宗谷の塩',
      'Mg・Kが豊富で高血圧改善に役立つとされている',
    ],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958477909.html',
    ],
  },
];

/**
 * 症状別の参考プロトコル
 */
export const symptomProtocols: SymptomProtocol[] = [
  {
    id: 'od',
    symptomLabel: '起立性調節障害（OD）',
    protocolSummary:
      'プロテイン20g×2、鉄剤（Nowアイアン36→フェロミア2T）、ナイアシンアミド（段階的に×6まで増量）、C1000×3',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958365123.html',
    ],
  },
  {
    id: 'ocd',
    symptomLabel: '強迫性障害',
    protocolSummary:
      'フェロミア2T、ナイアシンアミド（×6まで段階増量）、C1000×3、Mg100、死海ソルト入浴',
    nutrients: ['iron', 'niacinamide', 'vitamin_c', 'magnesium'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959140783.html',
    ],
  },
  {
    id: 'adhd_child',
    symptomLabel: 'ADHD傾向（小児）',
    protocolSummary:
      'プロテイン10g×2、高タンパク/低糖質食、フェロミア2T、ナイアシンアミド（×6まで増量）、C1000×3、Mg',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'magnesium'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12957954433.html',
    ],
  },
  {
    id: 'postpartum',
    symptomLabel: '産後のイライラ・不調',
    protocolSummary:
      'プロテイン10g×2、Nowアイアン36→フェロミア2T、ナイアシンアミド（×6まで増量）、C1000、プロマック1T',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'zinc'],
    labTests: ['BUN', 'フェリチン', 'ALP'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12957795249.html',
    ],
  },
  {
    id: 'schizophrenia',
    symptomLabel: '統合失調症（栄養療法併用）',
    protocolSummary:
      'プロテイン×2＋高タンパク/低糖質食、鉄剤（フェリチン150未満時）、ナイアシン3000mg＋C3000mg、ピロール尿症ならB50＋プロマック',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'b_complex', 'zinc'],
    labTests: ['BUN', 'フェリチン', 'ピロール尿検査'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959354060.html',
    ],
  },
  {
    id: 'developmental_child',
    symptomLabel: '発達の遅れ（小児）',
    protocolSummary:
      'プロテイン3〜5g×2、鉄剤（インクレミン等）、ナイアシンアミド',
    nutrients: ['protein', 'iron', 'niacinamide'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12959460335.html',
    ],
  },
  {
    id: 'irritability_aggression',
    symptomLabel: 'イライラ・衝動性',
    protocolSummary:
      'プロテイン20g×2、ナイアシンアミド（×6まで段階増量）、Mg、C1000×3、鉄剤',
    nutrients: ['protein', 'niacinamide', 'magnesium', 'vitamin_c', 'iron'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958705421.html',
    ],
  },
  {
    id: 'med_reduction',
    symptomLabel: '精神科薬の減薬サポート',
    protocolSummary:
      'まずフェリチン150以上を目指す（6〜12ヶ月）。鉄タンパク不足がある状態での減薬は極めて困難。ナイアシンアミド・Mgでメンタル安定化',
    nutrients: ['protein', 'iron', 'niacinamide', 'magnesium'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12958910539.html',
    ],
  },
  {
    id: 'rheumatoid',
    symptomLabel: '関節リウマチ（栄養療法併用）',
    protocolSummary:
      'プロテイン20g×2＋高タンパク/低糖質食、鉄剤（フェリチン確認）、ナイアシンアミド3000mg、C3000mg、Mg、オメガ3。炎症の軽減を目指す。',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'magnesium', 'omega_3'],
    labTests: ['BUN', 'フェリチン', 'CRP'],
    sourceArticles: [],
  },
  {
    id: 'appetite_poor_od',
    symptomLabel: '食欲不振を伴うOD',
    protocolSummary:
      '食欲がない場合はプロテインを少量頻回で。液体から始め、徐々に固形タンパク質を増やす。鉄はフェリチン確認後に開始。ナイアシンアミドは少量から段階的に。',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [],
  },
  {
    id: 'teacher_irritability',
    symptomLabel: '教師のイライラ・バーンアウト',
    protocolSummary:
      'ストレス環境下では栄養消耗が激しい。プロテイン20g×2、ナイアシンアミド3000mg/日、C3000mg/日、Mg。鉄は女性の場合特に重要。',
    nutrients: ['protein', 'niacinamide', 'vitamin_c', 'magnesium', 'iron'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12956449189.html',
    ],
  },
  {
    id: 'binge_eating',
    symptomLabel: '過食症',
    protocolSummary:
      'プロテイン×2が「過食の特効薬」。短期間で過食が止まるケースが報告されている。Fe36→フェロミア、ナイアシンアミド（×3→×6段階増量）、C1000、Mg100で頭痛・チョコ渇望も改善。',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'magnesium'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12954942371.html',
    ],
  },
  {
    id: 'panic_disorder',
    symptomLabel: 'パニック障害',
    protocolSummary:
      'プロテイン20g×2、Fe36×3、ナイアシンアミド×6、C1000×3、B50×2、E400×1、Mg100×4。月1回B+C+グルタチオン点滴。30年来のパニック障害が改善し飛行機に乗れた事例あり。',
    nutrients: ['protein', 'iron', 'niacinamide', 'vitamin_c', 'b_complex', 'magnesium'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12953890190.html',
    ],
  },
  {
    id: 'winter_depression',
    symptomLabel: '冬季うつ・冬の体調不良',
    protocolSummary:
      'ビタミンD不足が原因。D3&K2を1〜2錠追加。低体温対策として死海ソルト＋エプソムソルト入浴を毎日。',
    nutrients: ['vitamin_d3', 'magnesium'],
    labTests: ['25(OH)D'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12953565233.html',
    ],
  },
  {
    id: 'mg_deficiency',
    symptomLabel: 'マグネシウム不足症状',
    protocolSummary:
      '経口: クエン酸Mg100×4（分二）。経皮: 死海ソルト入浴を毎日。便秘・血圧・不整脈・肩凝り・腰痛・チック・ムズムズ脚の改善が報告されている。チョコレート渇望はMg不足のサイン。',
    nutrients: ['magnesium'],
    labTests: [],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12956656141.html',
      'https://ameblo.jp/kotetsutokumi/entry-12954032917.html',
    ],
  },
  {
    id: 'insufficient_response',
    symptomLabel: 'プロテイン＋ナイアシンアミドで効果不十分',
    protocolSummary:
      '70〜80%の方は3ヶ月で改善。不十分なら: 1) Mg100×4を追加（緩くなければ増量、最大1000〜1200mg）、2) ナイアシンアミドからフラッシュフリーナイアシンに変更（3ヶ月後ならフラッシュなし）。',
    nutrients: ['magnesium', 'niacinamide'],
    labTests: ['BUN', 'フェリチン'],
    sourceArticles: [
      'https://ameblo.jp/kotetsutokumi/entry-12955799554.html',
    ],
  },
];

/**
 * ブログで繰り返し言及される基本検査項目
 */
export const recommendedLabTests = [
  {
    name: 'BUN（尿素窒素）',
    purpose: 'たんぱく質摂取量の指標',
    targetRange: '20以上が望ましいとされている',
  },
  {
    name: 'フェリチン（貯蔵鉄）',
    purpose: '体内の鉄貯蔵量の指標',
    targetRange: '150以上（成人男性正常値: 150〜400）',
    notes: 'フェリチン30未満は重度の鉄不足とされている',
  },
  {
    name: 'ALP（アルカリフォスファターゼ）',
    purpose: '亜鉛・マグネシウム不足の指標',
    targetRange: '記事中では低値が問題視されている',
  },
];

/**
 * 段階的な栄養療法の進め方（ブログから読み取れる一般的パターン）
 *
 * ⚠ これは参考情報です。実践には専門家の指導が必要です。
 */
export const stepByStepApproach = [
  {
    step: 1,
    title: 'プロテイン開始＋高タンパク/低糖質食',
    description: 'まずたんぱく質の確保が最優先。プロテイン×2を開始。',
  },
  {
    step: 2,
    title: '鉄の評価と補充',
    description:
      'フェリチン値を測定し、低値ならサプリ（Fe36等）で開始。必要に応じて処方鉄剤を追加。',
  },
  {
    step: 3,
    title: 'ナイアシンアミド＋ビタミンC',
    description:
      '分子量が小さく必要量が多い。ナイアシンアミド＋C各3000mg/日を分三で。段階的に増量。',
  },
  {
    step: 4,
    title: 'マグネシウム',
    description:
      'サプリ＋経皮（入浴）で補充。お腹が緩くなったら経皮中心に切り替え。',
  },
  {
    step: 5,
    title: 'B群・亜鉛（必要に応じて）',
    description:
      'ピロール尿症がある場合はB50＋亜鉛（プロマック）。',
  },
];

/**
 * ブログ記事の参照リンク一覧
 */
export const blogArticleLinks = [
  {
    title: 'ナイアシンアミド',
    date: '2026-03-14',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959664730.html',
    topic: 'ナイアシンアミド3000mg＋C3000mgの推奨',
  },
  {
    title: 'メンタル不調がある際の栄養療法',
    date: '2026-03-13',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959560163.html',
    topic: '栄養療法全般',
  },
  {
    title: '発達の遅い2歳児',
    date: '2026-03-12',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959460335.html',
    topic: '小児の発達遅延への栄養介入',
  },
  {
    title: '医学部ではウソばかり教えている－6（統合失調症）',
    date: '2026-03-11',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959354060.html',
    topic: '統合失調症の栄養療法プロトコル',
  },
  {
    title: '鉄不足の男の子、鉄はいつまで飲めば良いのか？',
    date: '2026-03-10',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959247004.html',
    topic: '小児の鉄補充期間の基準',
  },
  {
    title: '最重度強迫性障害の中学生',
    date: '2026-03-09',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12959140783.html',
    topic: '強迫性障害の栄養療法症例',
  },
  {
    title: '精神科の薬を減らしたい',
    date: '2026-03-07',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12958910539.html',
    topic: '減薬と鉄タンパク不足の関連',
  },
  {
    title: '鉄の摂り方',
    date: '2026-03-06',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12958806356.html',
    topic: '女性・小児の鉄補充プロトコル',
  },
  {
    title: '脳性麻痺＋軽度発達遅滞の男性',
    date: '2026-03-05',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12958705421.html',
    topic: 'イライラ・衝動性への栄養介入',
  },
  {
    title: '自分で治す栄養療法１（良い油と良い塩）',
    date: '2026-03-03',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12958477909.html',
    topic: 'MCTオイル・ぬちまーす等の推奨',
  },
  {
    title: '起立性調節障害（OD）の中1女子',
    date: '2026-03-02',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12958365123.html',
    topic: 'ODの栄養療法症例',
  },
  {
    title: '経皮Mgで期待される効果',
    date: '2026-02-25',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12957822055.html',
    topic: '死海ソルト＋エプソムソルト入浴',
  },
  {
    title: 'イライラが止まらない産後の女性',
    date: '2026-02-24',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12957795249.html',
    topic: '産後の鉄タンパク不足',
  },
  {
    title: '落ち着きのない小学6年生男子',
    date: '2026-02-26',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12957954433.html',
    topic: 'ADHD傾向の小児への栄養介入',
  },
  {
    title: '現在のB+C+グルタチオン点滴',
    date: '2026-02-21',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12957388100.html',
    topic: '高濃度ビタミンC点滴の内容',
  },
  {
    title: 'フェリチンが150を超えると人生史上最高に元気になる',
    date: '2026-02-07',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12955927517.html',
    topic: 'フェリチン150の目標値と女性の鉄不足の現状',
  },
  {
    title: 'プロテイン＋ナイアシンアミドを3ヶ月継続しても効果が不十分な場合',
    date: '2026-02-06',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12955799554.html',
    topic: 'Mg追加・フラッシュフリーナイアシン変更の判断基準',
  },
  {
    title: '70代のリウマチ女性',
    date: '2026-02-05',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12955692327.html',
    topic: 'リウマチの栄養療法症例',
  },
  {
    title: 'ナイアシンアミドが規定量飲めない場合の対応',
    date: '2026-02-04',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12955610507.html',
    topic: 'ムカムカ・眠気時の用量調整',
  },
  {
    title: 'プロテイン摂取で期待できる効果',
    date: '2026-02-03',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12955478072.html',
    topic: 'ホエイプロテイン一択・全員に必要',
  },
  {
    title: '過食症の女性',
    date: '2026-01-29',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12954942371.html',
    topic: 'プロテインが過食の特効薬',
  },
  {
    title: '30年の経過を持つパニック障害の女性',
    date: '2026-01-19',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12953890190.html',
    topic: 'パニック障害の栄養療法で30年ぶりに飛行機搭乗',
  },
  {
    title: '冬になると体調が悪くなる人への対策',
    date: '2026-01-16',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12953565233.html',
    topic: 'ビタミンD追加と経皮Mg入浴',
  },
  {
    title: 'マグネシウム不足の治療',
    date: '2026-02-14',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12956656141.html',
    topic: '経口Mg＋死海ソルト入浴の改善報告',
  },
  {
    title: 'イライラが止まらない小学校教師',
    date: '2026-02-12',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12956449189.html',
    topic: '教師のバーンアウト・イライラの栄養介入',
  },
  {
    title: '食欲が乏しい起立性調節障害の中学生',
    date: '2026-02-09',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12956150130.html',
    topic: '食欲不振ODへの少量頻回プロテイン',
  },
  {
    title: '自閉症疑いの5歳児',
    date: '2026-02-19',
    url: 'https://ameblo.jp/kotetsutokumi/entry-12957189183.html',
    topic: '自閉症疑いの小児への栄養介入',
  },
];

/**
 * ブログの改善事例から抽出した「期待される変化」のタイムライン
 * ユーザーが理想の未来をイメージするための参考情報
 *
 * ⚠ これは個別の症例報告であり、全員に当てはまるものではありません。
 */
export interface ImprovementStory {
  id: string;
  condition: string;
  beforeState: string;
  afterState: string;
  timeframe: string;
  keyNutrients: string[];
  sourceUrl: string;
}

export const improvementStories: ImprovementStory[] = [
  {
    id: 'panic_30yr',
    condition: 'パニック障害（30年間）',
    beforeState: '飛行機に乗れない、頓服薬が手放せない、耳鳴り',
    afterState: '30年ぶりに薬なしで飛行機に搭乗。冬でも冷えなくなった。薬完全中止',
    timeframe: '約6ヶ月',
    keyNutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'C', 'B群', 'Mg'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12953890190.html',
  },
  {
    id: 'binge_eating_40s',
    condition: '過食症（14年間）',
    beforeState: '夜間の過食が止まらない、15kg増加、菓子・米の過食',
    afterState: '過食が完全に止まった。5kg減量。ウォーキング開始。頭痛消失。チョコ渇望なし',
    timeframe: '約3ヶ月',
    keyNutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'C', 'Mg'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12954942371.html',
  },
  {
    id: 'od_girl',
    condition: '起立性調節障害（中1女子）',
    beforeState: '朝起きられない、学校に行けない、立ちくらみ',
    afterState: '朝起きられるようになった。学校復帰',
    timeframe: '3〜6ヶ月',
    keyNutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'C'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12958365123.html',
  },
  {
    id: 'ferritin_150',
    condition: '慢性疲労・鉄タンパク不足',
    beforeState: 'だるい、疲れやすい、朝つらい、集中できない',
    afterState: '「人生史上最高に元気になった」',
    timeframe: 'フェリチン150到達まで6〜12ヶ月',
    keyNutrients: ['プロテイン', '鉄', 'C（鉄の吸収促進）'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12955927517.html',
  },
  {
    id: 'postpartum_irritability',
    condition: '産後のイライラ・不調',
    beforeState: 'イライラが止まらない、疲労感、気力低下',
    afterState: '穏やかに過ごせるようになった',
    timeframe: '2〜3ヶ月',
    keyNutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'C', '亜鉛'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12957795249.html',
  },
  {
    id: 'mg_deficiency',
    condition: 'Mg不足（便秘・血圧・不整脈・肩凝り）',
    beforeState: '便秘、高血圧、不整脈、肩凝り・腰痛、チック、ムズムズ脚',
    afterState: '便秘解消、血圧低下、不整脈消失、肩凝り腰痛改善',
    timeframe: '数週間〜1ヶ月',
    keyNutrients: ['Mg（経口＋入浴）'],
    sourceUrl: 'https://ameblo.jp/kotetsutokumi/entry-12956656141.html',
  },
];
