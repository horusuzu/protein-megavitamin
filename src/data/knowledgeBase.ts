/**
 * 藤川徳美氏のブログ・書籍から構築した栄養療法ナレッジベース
 * 症状・病名で検索 → 解決策（何をすればいいか）が分かる
 *
 * 出典: https://ameblo.jp/kotetsutokumi/
 * ⚠ 教育・参考目的。医療行為ではありません。
 */

export interface KnowledgeEntry {
  id: string;
  /** 検索用キーワード（症状名・病名・俗称など） */
  keywords: string[];
  /** 表示タイトル */
  title: string;
  /** カテゴリ */
  category: 'mental' | 'physical' | 'child' | 'female' | 'lifestyle' | 'nutrient';
  /** 概要 */
  summary: string;
  /** 推奨プロトコル */
  protocol: {
    step: number;
    action: string;
    detail: string;
  }[];
  /** 推奨サプリ・栄養素 */
  nutrients: string[];
  /** 推奨検査 */
  labTests: string[];
  /** 改善が期待できる期間 */
  expectedTimeframe: string;
  /** 注意点 */
  cautions: string[];
  /** 関連ブログ記事URL */
  sourceUrls: string[];
  /** 改善事例（あれば） */
  caseStudy?: string;
}

export const knowledgeBase: KnowledgeEntry[] = [
  // ==========================================
  // メンタル系
  // ==========================================
  {
    id: 'depression',
    keywords: ['うつ', 'うつ病', '鬱', '気分の落ち込み', 'やる気が出ない', '意欲低下', '抑うつ', 'depression'],
    title: 'うつ・気分の落ち込み',
    category: 'mental',
    summary: 'うつ症状の多くは鉄タンパク不足＋ナイアシンアミド不足が背景。プロテイン＋ナイアシンアミドで70〜80%が3ヶ月で改善。',
    protocol: [
      { step: 1, action: 'プロテイン開始', detail: 'ホエイプロテイン20g×2回/日。高タンパク/低糖質食に切り替え' },
      { step: 2, action: '鉄の評価', detail: 'フェリチン値を測定。150未満ならFe36で開始→フェロミア2T追加検討' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×1から→1000mg×3（計3000mg/日）まで段階増量' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3回/日（計3000mg）。ナイアシンアミドと同時摂取' },
      { step: 5, action: 'Mg＋B群', detail: '効果不十分なら Mg100×4＋B50×1〜2を追加' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg', 'B群', 'オメガ3'],
    labTests: ['BUN（20以上が目標）', 'フェリチン（150以上が目標）'],
    expectedTimeframe: 'プロテイン＋ナイアシンアミド3ヶ月で70〜80%が改善',
    cautions: [
      '精神科薬を服用中の方は自己判断で減薬しないでください',
      'フェリチン150到達まで6〜12ヶ月かかることがある',
      '自殺念慮がある場合はすぐに医療機関を受診してください',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959664730.html',
      'https://ameblo.jp/kotetsutokumi/entry-12955799554.html',
    ],
  },
  {
    id: 'anxiety',
    keywords: ['不安', '不安障害', '不安感', '心配', 'パニック', '動悸', 'ドキドキ', 'anxiety'],
    title: '不安障害・不安感',
    category: 'mental',
    summary: '不安症状はMg不足＋鉄タンパク不足と関連。Mg＋ナイアシンアミドが基本。パニック障害にも栄養療法で改善事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン開始', detail: '20g×2回/日' },
      { step: 2, action: 'マグネシウム', detail: 'Mg100×4（分二）＋死海ソルト＋エプソムソルト入浴を毎日' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×1から段階増量→3000mg/日' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3回/日' },
      { step: 5, action: '鉄の評価', detail: 'フェリチン確認。女性は特に重要' },
    ],
    nutrients: ['プロテイン', 'Mg', 'ナイアシンアミド', 'ビタミンC', '鉄', 'B群'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: 'Mg＋ナイアシンアミドで数週間〜3ヶ月',
    cautions: ['パニック発作が頻発する場合は医療機関を受診'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12953890190.html',
    ],
    caseStudy: '30年来のパニック障害の女性が栄養療法6ヶ月で薬なしで飛行機に搭乗できるようになった',
  },
  {
    id: 'panic_disorder',
    keywords: ['パニック障害', 'パニック発作', 'パニック', '過呼吸', '広場恐怖'],
    title: 'パニック障害',
    category: 'mental',
    summary: '30年来のパニック障害が栄養療法で改善した事例あり。鉄＋ナイアシンアミド＋Mg＋B群の総合アプローチ。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日' },
      { step: 2, action: '鉄', detail: 'Fe36×3→フェリチン150を目指す' },
      { step: 3, action: 'ナイアシンアミド', detail: '段階増量で×6（1000mg×3=3000mg/日）' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3' },
      { step: 5, action: 'B50＋E400＋Mg100×4', detail: 'B50×2、E400×1、Mg100×4' },
      { step: 6, action: '点滴（希望者）', detail: '月1回 B+C+グルタチオン点滴' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'B群', 'ビタミンE', 'Mg'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '約6ヶ月で大幅改善の事例あり',
    cautions: ['向精神薬を服用中の方は自己判断で減薬しないでください'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12953890190.html',
    ],
    caseStudy: '30年間パニック障害の女性: Fe36×3, ナイアシンアミド×6, C1000×3, B50×2, E400, Mg100×4で改善。飛行機搭乗可能に。冷えも解消。',
  },
  {
    id: 'ocd',
    keywords: ['強迫性障害', '強迫観念', '強迫行為', '確認行為', '手洗い', 'OCD'],
    title: '強迫性障害（OCD）',
    category: 'mental',
    summary: '最重度の強迫性障害でも鉄＋ナイアシンアミド＋Mg＋Cで改善事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン＋高タンパク食', detail: '20g×2回/日' },
      { step: 2, action: '鉄', detail: 'フェロミア2T' },
      { step: 3, action: 'ナイアシンアミド', detail: '×6まで段階増量（計3000mg/日）' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3' },
      { step: 5, action: 'Mg', detail: 'Mg100＋死海ソルト入浴' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: ['精神科薬は自己判断で中止しないでください'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959140783.html',
    ],
    caseStudy: '最重度強迫性障害の中学生が栄養療法で改善',
  },
  {
    id: 'schizophrenia',
    keywords: ['統合失調症', '幻覚', '幻聴', '妄想', '陽性症状', '陰性症状'],
    title: '統合失調症（栄養療法併用）',
    category: 'mental',
    summary: 'プロテイン＋高タンパク食＋鉄＋ナイアシン3000mg＋C3000mg。ピロール尿症ならB50＋亜鉛追加。',
    protocol: [
      { step: 1, action: 'プロテイン＋高タンパク/低糖質食', detail: '20g×2回/日' },
      { step: 2, action: '鉄', detail: 'フェリチン150未満時に補充' },
      { step: 3, action: 'ナイアシン', detail: '3000mg/日（分三）' },
      { step: 4, action: 'ビタミンC', detail: '3000mg/日（分三）' },
      { step: 5, action: 'ピロール尿検査', detail: '陽性ならB50＋プロマック1T追加' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシン', 'ビタミンC', 'B群', '亜鉛'],
    labTests: ['BUN', 'フェリチン', 'ピロール尿検査'],
    expectedTimeframe: '3〜6ヶ月以上',
    cautions: [
      '精神科の治療を自己中断しないでください',
      'ピロール尿検査で個別対応が必要',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959354060.html',
    ],
  },
  {
    id: 'irritability',
    keywords: ['イライラ', '怒りっぽい', '衝動性', 'キレやすい', '暴力', '攻撃性'],
    title: 'イライラ・衝動性',
    category: 'mental',
    summary: 'イライラは「心の問題」ではなく栄養不足の可能性。プロテイン＋鉄＋ナイアシンアミド＋Mgで改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日' },
      { step: 2, action: 'ナイアシンアミド', detail: '段階増量で3000mg/日' },
      { step: 3, action: 'Mg', detail: 'Mg100×4＋入浴' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3' },
      { step: 5, action: '鉄', detail: 'フェリチン確認。女性は特に重要' },
    ],
    nutrients: ['プロテイン', 'ナイアシンアミド', 'Mg', 'ビタミンC', '鉄', 'B群'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '1〜3ヶ月',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12958705421.html',
      'https://ameblo.jp/kotetsutokumi/entry-12956449189.html',
    ],
    caseStudy: 'イライラが止まらない小学校教師が栄養療法で改善',
  },
  {
    id: 'insomnia',
    keywords: ['不眠', '眠れない', '睡眠障害', '中途覚醒', '早朝覚醒', '入眠困難', '熟睡できない'],
    title: '不眠・睡眠障害',
    category: 'mental',
    summary: 'Mg不足が主因のケースが多い。経口Mg＋経皮Mg（入浴）のダブルアプローチ。',
    protocol: [
      { step: 1, action: 'マグネシウム入浴', detail: '死海ソルト200ml×3＋エプソムソルト×6を毎日入浴' },
      { step: 2, action: '経口Mg', detail: 'Mg100（クエン酸Mg）を就寝前' },
      { step: 3, action: 'プロテイン（就寝前）', detail: '10〜20gを就寝30分〜1時間前' },
      { step: 4, action: 'ナイアシンアミド', detail: '就寝前の摂取で入眠改善の報告あり' },
    ],
    nutrients: ['Mg（経口＋経皮）', 'プロテイン', 'ナイアシンアミド'],
    labTests: [],
    expectedTimeframe: '数日〜数週間',
    cautions: ['お腹が緩くなったらMg減量し経皮中心に切り替え'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12957822055.html',
    ],
  },
  {
    id: 'binge_eating',
    keywords: ['過食', '過食症', '食べ過ぎ', '暴食', '夜間の過食', 'むちゃ食い', '摂食障害'],
    title: '過食症',
    category: 'mental',
    summary: 'プロテインが「過食の特効薬」。短期間で過食が止まるケースが報告されている。',
    protocol: [
      { step: 1, action: 'プロテイン開始', detail: '20g×2回が最優先。「過食の特効薬」' },
      { step: 2, action: '鉄', detail: 'Fe36→フェロミア追加' },
      { step: 3, action: 'ナイアシンアミド', detail: '×3→×6段階増量' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3' },
      { step: 5, action: 'Mg', detail: 'Mg100。チョコレート渇望はMg不足のサイン' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '約3ヶ月で過食が止まり、体重減少も',
    cautions: ['重度の摂食障害は専門医との併用を推奨'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12954942371.html',
    ],
    caseStudy: '14年間の過食症が3ヶ月で完全に止まった。5kg減量。頭痛消失。チョコ渇望なし。',
  },
  {
    id: 'med_reduction',
    keywords: ['減薬', '断薬', '精神科薬', '薬を減らしたい', '薬をやめたい', '離脱症状'],
    title: '精神科薬の減薬サポート',
    category: 'mental',
    summary: 'まずフェリチン150以上を目指す。鉄タンパク不足がある状態での減薬は極めて困難。',
    protocol: [
      { step: 1, action: 'フェリチン150を最優先', detail: 'プロテイン＋鉄で6〜12ヶ月かけてフェリチン150を目指す' },
      { step: 2, action: 'ナイアシンアミド', detail: '3000mg/日でメンタル安定化' },
      { step: 3, action: 'Mg', detail: '睡眠・不安の安定化にMg100×4＋入浴' },
      { step: 4, action: '医師と相談して減薬', detail: '栄養状態が整ってから医師の指導下で段階的に' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'Mg', 'ビタミンC'],
    labTests: ['BUN', 'フェリチン（150以上が必須条件）'],
    expectedTimeframe: '栄養状態の整備に6〜12ヶ月。その後段階的減薬',
    cautions: [
      '絶対に自己判断で減薬しないでください',
      'フェリチン150未満での減薬は離脱症状リスクが非常に高い',
      '必ず主治医と相談の上で進めてください',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12958910539.html',
    ],
  },
  {
    id: 'winter_depression',
    keywords: ['冬季うつ', '冬の体調不良', '季節性', '冬に元気がない', 'SAD', '日照不足'],
    title: '冬季うつ・冬の体調不良',
    category: 'mental',
    summary: 'ビタミンD不足が主因。D3&K2を追加し、経皮Mg入浴で低体温対策。',
    protocol: [
      { step: 1, action: 'ビタミンD3', detail: 'D3&K2を1〜2錠/日追加（5000IU）' },
      { step: 2, action: '経皮Mg入浴', detail: '死海ソルト＋エプソムソルト入浴を毎日。低体温対策' },
      { step: 3, action: '基本プロトコル継続', detail: 'プロテイン＋鉄＋ナイアシンアミド＋C' },
    ],
    nutrients: ['ビタミンD3', 'Mg（入浴）', 'プロテイン'],
    labTests: ['25(OH)D（ビタミンD血中濃度）'],
    expectedTimeframe: '数週間',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12953565233.html',
    ],
  },

  // ==========================================
  // 身体系
  // ==========================================
  {
    id: 'fatigue',
    keywords: ['疲れ', '疲労', 'だるい', '倦怠感', '慢性疲労', 'エネルギー不足', 'バテる'],
    title: '疲労・慢性疲労',
    category: 'physical',
    summary: '疲労の根本原因はたんぱく質不足。プロテイン開始2〜4週間で変化を感じる方が多い。',
    protocol: [
      { step: 1, action: 'プロテイン開始', detail: '20g×2回/日。最優先事項' },
      { step: 2, action: '高タンパク/低糖質食', detail: '肉200g/日＋卵3個/日を目標' },
      { step: 3, action: 'ナイアシンアミド', detail: '3000mg/日（段階増量）' },
      { step: 4, action: 'ビタミンC＋B群', detail: 'C1000×3、B50×1〜2' },
      { step: 5, action: '鉄の評価', detail: 'フェリチン測定。150以上で「人生史上最高に元気になった」の声多数' },
    ],
    nutrients: ['プロテイン', 'ナイアシンアミド', 'ビタミンC', 'B群', '鉄'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: 'プロテイン開始2〜4週間で変化。フェリチン150到達で劇的改善',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12955927517.html',
      'https://ameblo.jp/kotetsutokumi/entry-12955478072.html',
    ],
    caseStudy: 'フェリチン150を超えると「人生史上最高に元気になる」と多数報告あり',
  },
  {
    id: 'od',
    keywords: ['起立性調節障害', 'OD', '朝起きられない', '立ちくらみ', '起立性', '不登校'],
    title: '起立性調節障害（OD）',
    category: 'physical',
    summary: '思春期の不登校の大きな原因。プロテイン＋鉄＋ナイアシンアミドで学校復帰の事例多数。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2（食欲がなければ少量頻回で液体から）' },
      { step: 2, action: '鉄', detail: 'Nowアイアン36→フェロミア2T' },
      { step: 3, action: 'ナイアシンアミド', detail: '段階的に×6まで増量（計3000mg/日）' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3' },
      { step: 5, action: 'Mg', detail: '入浴で経皮補充' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月で学校復帰の事例あり',
    cautions: ['食欲がない場合は少量頻回で液体プロテインから'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12958365123.html',
      'https://ameblo.jp/kotetsutokumi/entry-12956150130.html',
    ],
    caseStudy: 'OD中1女子が栄養療法で朝起きられるようになり学校復帰',
  },
  {
    id: 'anemia_iron',
    keywords: ['貧血', '鉄欠乏', 'フェリチン', '鉄不足', '氷食症', 'ヘモグロビン', '鉄剤'],
    title: '鉄欠乏・貧血',
    category: 'physical',
    summary: 'フェリチン150以上が目標。日本女性の大半はフェリチン低値。氷食症は重度鉄欠乏のサイン。',
    protocol: [
      { step: 1, action: 'フェリチン測定', detail: '血液検査でフェリチン値を確認（30未満は重度不足）' },
      { step: 2, action: 'サプリ開始', detail: 'NOW Foods Iron 36mgで開始' },
      { step: 3, action: '処方鉄剤追加', detail: 'フェリチン150未満ならフェロミア2T追加を医師に相談' },
      { step: 4, action: 'ビタミンCと同時摂取', detail: '鉄の吸収を促進。お茶/コーヒーとは2時間あける' },
      { step: 5, action: 'フェリチン150到達で減量', detail: '3ヶ月毎に再検査。150以上でサプリ減量' },
    ],
    nutrients: ['鉄', 'ビタミンC', 'プロテイン'],
    labTests: ['フェリチン（150以上が目標）', 'BUN', 'Hb', 'MCV'],
    expectedTimeframe: 'フェリチン150到達まで6〜12ヶ月',
    cautions: [
      '鉄過剰・ヘモクロマトーシス既往は禁忌',
      '男性の鉄サプリは必ず検査後に',
      'フェリチン150以上で減量',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12958806356.html',
      'https://ameblo.jp/kotetsutokumi/entry-12955927517.html',
    ],
  },
  {
    id: 'cold_sensitivity',
    keywords: ['冷え', '冷え性', '手足が冷たい', '低体温', '寒がり'],
    title: '冷え性・低体温',
    category: 'physical',
    summary: '冷えは鉄不足のサイン。フェリチン150で「冬でも冷えなくなった」という声多数。',
    protocol: [
      { step: 1, action: '鉄の評価', detail: 'フェリチン測定。150未満なら積極補充' },
      { step: 2, action: 'プロテイン', detail: '20g×2回/日。熱産生にたんぱく質が必要' },
      { step: 3, action: '経皮Mg入浴', detail: '死海ソルト＋エプソムソルトで毎日入浴。体の芯から温まる' },
      { step: 4, action: 'ビタミンE', detail: 'E400×1で末梢循環改善' },
    ],
    nutrients: ['鉄', 'プロテイン', 'Mg（入浴）', 'ビタミンE'],
    labTests: ['フェリチン'],
    expectedTimeframe: '鉄＋プロテインで3〜6ヶ月',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12955927517.html',
    ],
  },
  {
    id: 'mg_deficiency',
    keywords: ['マグネシウム不足', '便秘', '高血圧', '不整脈', '肩こり', '腰痛', 'チック', 'ムズムズ脚', 'こむら返り', '足がつる'],
    title: 'マグネシウム不足症候群',
    category: 'physical',
    summary: 'Mg不足は便秘・血圧・不整脈・肩凝り・腰痛・チック・ムズムズ脚など多彩な症状を引き起こす。チョコレート渇望はMg不足のサイン。',
    protocol: [
      { step: 1, action: '経口Mg', detail: 'クエン酸Mg100×4（分二）。お腹が緩くなければ増量可。最大1000〜1200mg' },
      { step: 2, action: '経皮Mg入浴', detail: '死海ソルト200ml×3＋エプソムソルト×6を毎日入浴' },
      { step: 3, action: '良い塩', detail: 'ぬちまーす5gを朝のお茶に。Mg・K含有' },
    ],
    nutrients: ['Mg（経口＋経皮）', '良い塩（ぬちまーす）'],
    labTests: [],
    expectedTimeframe: '数週間〜1ヶ月',
    cautions: ['お腹が緩くなったら減量し経皮中心に切り替え'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12956656141.html',
      'https://ameblo.jp/kotetsutokumi/entry-12954032917.html',
      'https://ameblo.jp/kotetsutokumi/entry-12957822055.html',
    ],
    caseStudy: '便秘解消、血圧低下、不整脈消失、肩凝り腰痛改善の報告多数',
  },
  {
    id: 'digestive',
    keywords: ['胃腸', '胃もたれ', '下痢', '消化不良', '腸', 'お腹の調子'],
    title: '胃腸の不調',
    category: 'physical',
    summary: '便秘はMg不足のサイン。亜鉛は消化酵素の材料。プロテインを少量から開始。',
    protocol: [
      { step: 1, action: 'プロテイン少量から', detail: '5〜10gから開始し徐々に増量' },
      { step: 2, action: 'Mg', detail: 'Mg100。便秘改善効果あり' },
      { step: 3, action: '亜鉛', detail: 'プロマック1T。消化酵素の材料' },
    ],
    nutrients: ['プロテイン', 'Mg', '亜鉛'],
    labTests: ['ALP（亜鉛不足の指標）'],
    expectedTimeframe: '数週間',
    cautions: ['プロテインで胃もたれする場合は少量頻回で'],
    sourceUrls: [],
  },
  {
    id: 'skin_issues',
    keywords: ['肌荒れ', 'ニキビ', '乾燥肌', 'アトピー', '湿疹', '肌トラブル', 'かゆみ'],
    title: '肌荒れ・肌トラブル',
    category: 'physical',
    summary: '肌はタンパク質でできている。プロテイン＋亜鉛＋ビタミンCが基本。コラーゲン合成にはタンパク質+鉄+ビタミンCが必要。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日。コラーゲンの材料' },
      { step: 2, action: '亜鉛', detail: 'プロマック1T or Zn50mg。肌の再生に必須' },
      { step: 3, action: 'ビタミンC', detail: '1000mg×3。コラーゲン合成に必要' },
      { step: 4, action: '鉄', detail: 'コラーゲン合成にプロテイン＋鉄＋Cの三点セット' },
      { step: 5, action: 'オメガ3', detail: '炎症を抑える。EPA/DHA 1000〜2000mg/日' },
    ],
    nutrients: ['プロテイン', '亜鉛', 'ビタミンC', '鉄', 'オメガ3'],
    labTests: ['フェリチン', 'ALP'],
    expectedTimeframe: '1〜3ヶ月',
    cautions: [],
    sourceUrls: [],
  },
  {
    id: 'hair_loss',
    keywords: ['抜け毛', '薄毛', '脱毛', '髪が抜ける', '髪が薄い'],
    title: '抜け毛・薄毛',
    category: 'physical',
    summary: '髪はケラチン（タンパク質）と鉄・亜鉛で作られる。フェリチン150で抜け毛改善の報告多数。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日。ケラチンの材料' },
      { step: 2, action: '鉄', detail: 'フェリチン150を目指す' },
      { step: 3, action: '亜鉛', detail: '30〜50mg/日' },
      { step: 4, action: 'ビタミンC', detail: '鉄の吸収促進' },
    ],
    nutrients: ['プロテイン', '鉄', '亜鉛', 'ビタミンC'],
    labTests: ['フェリチン'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: [],
    sourceUrls: [],
  },
  {
    id: 'rheumatoid',
    keywords: ['リウマチ', '関節リウマチ', '関節痛', '自己免疫', 'RA'],
    title: '関節リウマチ（栄養療法併用）',
    category: 'physical',
    summary: 'プロテイン＋ナイアシンアミド3000mg＋C3000mg＋Mg＋オメガ3で炎症軽減を目指す。',
    protocol: [
      { step: 1, action: 'プロテイン＋高タンパク食', detail: '20g×2回/日' },
      { step: 2, action: '鉄', detail: 'フェリチン確認後に補充' },
      { step: 3, action: 'ナイアシンアミド＋C', detail: '各3000mg/日（分三）' },
      { step: 4, action: 'Mg＋オメガ3', detail: '抗炎症アプローチ' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg', 'オメガ3'],
    labTests: ['BUN', 'フェリチン', 'CRP'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: ['現在のリウマチ治療を中断しないでください'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12955692327.html',
    ],
    caseStudy: '70代リウマチ女性が栄養療法で改善',
  },
  {
    id: 'blood_sugar',
    keywords: ['食後の眠気', '血糖値', '低血糖', '糖質依存', '甘いもの', '食後に眠い'],
    title: '食後の眠気・血糖値の乱高下',
    category: 'physical',
    summary: '高タンパク/低糖質食が基本。プロテインを先に飲んでから食事で血糖値安定。',
    protocol: [
      { step: 1, action: '高タンパク/低糖質食', detail: '糖質を減らし、タンパク質・脂質中心に' },
      { step: 2, action: 'プロテイン', detail: '食前にプロテインを飲むと血糖値の急上昇を防ぐ' },
      { step: 3, action: 'B群', detail: '糖代謝にB群が必要' },
    ],
    nutrients: ['プロテイン', 'B群'],
    labTests: [],
    expectedTimeframe: '数日〜2週間で食後の眠気改善',
    cautions: ['糖尿病の方は医師と相談'],
    sourceUrls: [],
  },
  {
    id: 'headache',
    keywords: ['頭痛', '偏頭痛', '片頭痛', 'ずつう', '頭が痛い'],
    title: '頭痛・偏頭痛',
    category: 'physical',
    summary: 'Mg不足と鉄タンパク不足が原因のケースが多い。Mg＋鉄＋ナイアシンアミドで改善。',
    protocol: [
      { step: 1, action: 'Mg', detail: 'Mg100×4＋死海ソルト入浴' },
      { step: 2, action: 'プロテイン＋鉄', detail: '鉄タンパク不足の改善' },
      { step: 3, action: 'ナイアシンアミド', detail: '血管拡張作用による改善' },
    ],
    nutrients: ['Mg', 'プロテイン', '鉄', 'ナイアシンアミド'],
    labTests: ['フェリチン'],
    expectedTimeframe: '数週間〜1ヶ月',
    cautions: [],
    sourceUrls: [],
    caseStudy: '過食症女性の頭痛がMg＋ナイアシンアミドで消失',
  },

  // ==========================================
  // 女性系
  // ==========================================
  {
    id: 'pms',
    keywords: ['PMS', '月経前症候群', '生理前', '生理前のイライラ', '生理前の落ち込み'],
    title: 'PMS（月経前症候群）',
    category: 'female',
    summary: 'Mg＋B群＋鉄で2〜3周期で改善。PMSは栄養介入で大きく改善できる可能性がある。',
    protocol: [
      { step: 1, action: 'Mg', detail: 'Mg100×4＋入浴。PMSに最も効果的' },
      { step: 2, action: 'B群', detail: 'B50×1〜2' },
      { step: 3, action: '鉄', detail: 'フェリチン確認。月経で鉄を失う' },
      { step: 4, action: 'プロテイン', detail: '20g×2回/日' },
    ],
    nutrients: ['Mg', 'B群', '鉄', 'プロテイン'],
    labTests: ['フェリチン'],
    expectedTimeframe: '2〜3周期（2〜3ヶ月）',
    cautions: [],
    sourceUrls: [],
  },
  {
    id: 'heavy_period',
    keywords: ['過多月経', '生理が重い', '生理が多い', 'レバー状', '経血が多い', '月経過多'],
    title: '過多月経',
    category: 'female',
    summary: '過多月経はフェリチンを下げる大きな原因。鉄＋C＋プロテインが基本。',
    protocol: [
      { step: 1, action: '鉄の積極補充', detail: 'フェロミア2T＋Fe36。出血分を上回る鉄補充が必要' },
      { step: 2, action: 'ビタミンC', detail: '鉄吸収促進。1000mg×3' },
      { step: 3, action: 'プロテイン', detail: '20g×2回/日' },
      { step: 4, action: 'B12', detail: '造血ビタミン' },
    ],
    nutrients: ['鉄', 'ビタミンC', 'プロテイン', 'B12'],
    labTests: ['フェリチン（月経がある女性は特に重要）', 'Hb'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: ['産婦人科的な原因の検索も重要'],
    sourceUrls: [],
  },
  {
    id: 'postpartum',
    keywords: ['産後', '産後うつ', '産後のイライラ', '出産後', '授乳', '母乳'],
    title: '産後の不調',
    category: 'female',
    summary: '出産で大量の鉄を失う。産後の不調は鉄タンパク補充で改善する方が多い。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '10g×2回/日から開始' },
      { step: 2, action: '鉄', detail: 'Nowアイアン36→フェロミア2T。出産で鉄を大量喪失' },
      { step: 3, action: 'ナイアシンアミド', detail: '×6まで増量。メンタル安定' },
      { step: 4, action: 'ビタミンC＋亜鉛', detail: 'C1000、プロマック1T' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', '亜鉛'],
    labTests: ['BUN', 'フェリチン', 'ALP'],
    expectedTimeframe: '2〜3ヶ月',
    cautions: ['授乳中のサプリは医師に確認を推奨'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12957795249.html',
    ],
    caseStudy: '産後のイライラが止まらない女性が栄養療法で穏やかに',
  },

  // ==========================================
  // 小児・発達
  // ==========================================
  {
    id: 'adhd_child',
    keywords: ['ADHD', '注意欠陥', '多動', '注意欠如', '落ち着きがない', '集中できない', '忘れ物'],
    title: 'ADHD傾向（小児・成人）',
    category: 'child',
    summary: 'ADHD傾向は鉄タンパク不足と深く関連。プロテイン＋鉄＋ナイアシンアミドで改善事例多数。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '小児: 3〜10g×2回/日。成人: 20g×2回/日' },
      { step: 2, action: '高タンパク/低糖質食', detail: '糖質を減らし、肉・卵・チーズを増やす' },
      { step: 3, action: '鉄', detail: 'フェロミア2T（小児: インクレミン）' },
      { step: 4, action: 'ナイアシンアミド', detail: '段階増量で×6（小児は体重に応じて調整）' },
      { step: 5, action: 'ビタミンC＋Mg', detail: 'C1000×3、Mg入浴' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC', 'Mg', 'オメガ3'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: [
      '小児の鉄は身長の伸びが止まるまで継続の考え方',
      '服薬中の場合は主治医と相談',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12957954433.html',
    ],
    caseStudy: '落ち着きのない小6男子が栄養療法で改善',
  },
  {
    id: 'asd_child',
    keywords: ['ASD', '自閉症', '自閉スペクトラム', 'アスペルガー', '自閉症疑い', '広汎性発達障害'],
    title: 'ASD傾向・自閉症',
    category: 'child',
    summary: 'ASD傾向でも栄養介入で改善事例あり。プロテイン＋鉄＋ナイアシンアミド＋オメガ3。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '小児: 3〜5g×2回から開始。偏食がある場合はプロテインを飲み物に混ぜる工夫' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→補充' },
      { step: 3, action: 'ナイアシンアミド', detail: '少量から段階的に' },
      { step: 4, action: 'オメガ3', detail: '脳の発達にDHAが重要' },
      { step: 5, action: 'Mg', detail: '入浴で経皮補充（内服が難しい子にも有効）' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'オメガ3', 'Mg', 'ビタミンC'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月以上',
    cautions: ['偏食の子にはプロテインを少量ずつ混ぜる工夫が必要'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12957189183.html',
    ],
    caseStudy: '自閉症疑いの5歳児への栄養介入',
  },
  {
    id: 'developmental_delay',
    keywords: ['発達の遅れ', '発達遅延', '発達障害', '言葉が遅い', '歩くのが遅い', '成長が遅い'],
    title: '発達の遅れ（小児）',
    category: 'child',
    summary: '発達の遅れは栄養不足が背景にあるケースが多い。プロテイン3〜5g×2から。鉄とナイアシンアミドが重要。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '3〜5g×2回/日（小児用量）。液体に混ぜて' },
      { step: 2, action: '鉄', detail: 'インクレミン等で開始。フェリチン測定必須' },
      { step: 3, action: 'ナイアシンアミド', detail: '少量から。体重に応じた用量' },
      { step: 4, action: '高タンパク食', detail: '卵・肉・チーズを増やす。糖質を減らす' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月で変化が見える方が多い',
    cautions: ['小児の用量は体重に応じて調整'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959460335.html',
    ],
    caseStudy: '発達の遅い2歳児への栄養介入で改善',
  },
  {
    id: 'child_speech',
    keywords: ['言葉の遅れ', '発語', '言語発達', '話さない', '言葉が出ない', '言語遅延'],
    title: '言葉の遅れ（小児）',
    category: 'child',
    summary: '脳の発達にたんぱく質・鉄・DHAが必須。プロテイン＋鉄＋オメガ3で言葉が増える報告あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '3〜5g×2回/日' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→インクレミン等' },
      { step: 3, action: 'オメガ3', detail: 'DHAが脳の発達に必要。フィッシュオイル' },
      { step: 4, action: 'ナイアシンアミド＋C', detail: '脳の神経伝達物質の材料' },
      { step: 5, action: '亜鉛', detail: '成長・発達に必要' },
    ],
    nutrients: ['プロテイン', '鉄', 'オメガ3（DHA）', 'ナイアシンアミド', 'ビタミンC', '亜鉛'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '3〜6ヶ月で言葉が増える報告あり',
    cautions: [],
    sourceUrls: [],
  },
  {
    id: 'child_tantrum',
    keywords: ['癇癪', 'かんしゃく', '感情不安定', '泣き叫ぶ', 'キレる', '暴れる', '小児のイライラ'],
    title: '癇癪・感情の不安定（小児）',
    category: 'child',
    summary: '癇癪は「わがまま」ではなく栄養不足の可能性。鉄タンパク＋ナイアシンアミド＋Mgで改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '小児: 3〜10g×2回/日' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→補充' },
      { step: 3, action: 'ナイアシンアミド', detail: 'メンタル安定化。少量から' },
      { step: 4, action: 'Mg', detail: '入浴で経皮補充。リラックス効果' },
      { step: 5, action: '低糖質食', detail: '血糖値の乱高下が癇癪を悪化させる' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'Mg', 'ビタミンC'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '2〜4ヶ月',
    cautions: ['糖質（お菓子・ジュース）の制限が重要'],
    sourceUrls: [],
  },
  {
    id: 'child_picky_eating',
    keywords: ['偏食', '少食', '食べない', '食が細い', 'ピッキーイーター', '好き嫌い'],
    title: '偏食・少食（小児）',
    category: 'child',
    summary: '偏食は亜鉛不足で味覚が鈍っている可能性。亜鉛補充で「食べられるようになった」という声も。',
    protocol: [
      { step: 1, action: '亜鉛', detail: '味覚回復のため。プロマック等' },
      { step: 2, action: 'プロテイン', detail: '飲み物に少量混ぜる（3〜5gから）' },
      { step: 3, action: '鉄', detail: 'フェリチン測定→必要なら補充' },
      { step: 4, action: 'B群', detail: '食欲増進に関連' },
    ],
    nutrients: ['亜鉛', 'プロテイン', '鉄', 'B群'],
    labTests: ['ALP（亜鉛不足の指標）', 'フェリチン'],
    expectedTimeframe: '1〜3ヶ月で食欲改善の報告あり',
    cautions: ['無理に食べさせず、プロテインで補う工夫を'],
    sourceUrls: [],
  },
  {
    id: 'child_iron_duration',
    keywords: ['子供の鉄', '小児の鉄', '鉄はいつまで', '成長期の鉄'],
    title: '小児の鉄補充期間',
    category: 'child',
    summary: '男児の鉄不足は発達障害と関連する可能性。成長期の子どもは身長の伸びが止まるまで継続。',
    protocol: [
      { step: 1, action: 'フェリチン測定', detail: '3ヶ月毎に再検査' },
      { step: 2, action: '鉄サプリ', detail: 'Fe27（小児）〜Fe36で開始。必要に応じてインクレミン追加' },
      { step: 3, action: '継続基準', detail: '身長の伸びが止まるまで継続の考え方' },
    ],
    nutrients: ['鉄', 'ビタミンC', 'プロテイン'],
    labTests: ['フェリチン（3ヶ月毎）'],
    expectedTimeframe: '身長の伸びが止まるまで長期継続',
    cautions: ['定期的なフェリチン測定が重要'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959247004.html',
    ],
  },

  // ==========================================
  // 栄養素・食事
  // ==========================================
  {
    id: 'protein_guide',
    keywords: ['プロテイン', 'たんぱく質', 'ホエイ', 'タンパク質不足', 'BUN', 'プロテインの飲み方'],
    title: 'プロテインの基本',
    category: 'nutrient',
    summary: '全員に必要。ホエイプロテイン一択。20g×2回/日が基本。BUN20以上が目標。',
    protocol: [
      { step: 1, action: '商品選び', detail: 'ホエイプロテイン（WPC or WPI）。人工甘味料不使用が望ましい' },
      { step: 2, action: '飲み方', detail: '水または牛乳200mlに20gを溶かす。朝・夕の2回' },
      { step: 3, action: '食事との関係', detail: '食事の30分前または間食として。高タンパク/低糖質食と併用' },
      { step: 4, action: '効果の確認', detail: 'BUN20以上が十分な摂取の目安' },
    ],
    nutrients: ['ホエイプロテイン'],
    labTests: ['BUN（20以上が目標）'],
    expectedTimeframe: '2〜4週間で変化を感じ始める方が多い',
    cautions: [
      '腎疾患のある方は医師に相談',
      '胃もたれする場合は5〜10gから開始',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12955478072.html',
    ],
  },
  {
    id: 'niacinamide_guide',
    keywords: ['ナイアシンアミド', 'ナイアシン', 'ニコチンアミド', 'ビタミンB3', 'フラッシュ'],
    title: 'ナイアシンアミドの飲み方',
    category: 'nutrient',
    summary: '3000mg/日（分三）が目標。段階的に増量。ビタミンCと同時摂取。効果不十分ならフラッシュフリーナイアシンに変更。',
    protocol: [
      { step: 1, action: '×1（500mg×1回/日）', detail: '最初の2週間' },
      { step: 2, action: '×3（500mg×3回/日）', detail: '2〜4週目' },
      { step: 3, action: '×6（1000mg×3回/日）', detail: '1ヶ月以降。計3000mg/日が目標' },
      { step: 4, action: '効果不十分な場合', detail: '3ヶ月後にフラッシュフリーナイアシンに変更（3ヶ月後ならフラッシュなし）' },
    ],
    nutrients: ['ナイアシンアミド', 'ビタミンC（同時摂取推奨）'],
    labTests: [],
    expectedTimeframe: '3ヶ月で70〜80%が改善',
    cautions: [
      'ムカムカ・眠気が出る場合は減量',
      '規定量飲めない場合は無理しない',
    ],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12959664730.html',
      'https://ameblo.jp/kotetsutokumi/entry-12955610507.html',
      'https://ameblo.jp/kotetsutokumi/entry-12955799554.html',
    ],
  },
  {
    id: 'good_oil_salt',
    keywords: ['油', 'MCTオイル', 'バター', 'ラード', 'オリーブオイル', '塩', 'ぬちまーす', '食用油'],
    title: '良い油と良い塩',
    category: 'nutrient',
    summary: 'MCTオイル（非加熱）、バター・ラード（加熱用）が推奨。塩はぬちまーす5g/朝。マーガリン・植物油は避ける。',
    protocol: [
      { step: 1, action: '良い油', detail: '非加熱: MCTオイル（プロテインに混ぜる可）。加熱: バター・ラード。オリーブオイルは遮光瓶の本物を短期間で' },
      { step: 2, action: '避ける油', detail: 'マーガリン、ショートニング、一般的な植物油（サラダ油・キャノーラ油等）' },
      { step: 3, action: '良い塩', detail: 'ぬちまーす5gを朝のお茶に混ぜて飲む。Mg・Kが豊富' },
      { step: 4, action: '推奨の塩', detail: 'ぬちまーす、雪塩、宗谷の塩' },
    ],
    nutrients: ['MCTオイル', '良質な塩（ぬちまーす等）'],
    labTests: [],
    expectedTimeframe: '—',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12958477909.html',
    ],
  },
  {
    id: 'mg_bath',
    keywords: ['Mg入浴', 'エプソムソルト', '死海ソルト', '経皮吸収', 'マグネシウム入浴'],
    title: '経皮Mg入浴法',
    category: 'nutrient',
    summary: '死海ソルト200ml×3＋エプソムソルト×6の入浴を毎日。便秘・血圧・不整脈・肩凝り・不眠に効果。',
    protocol: [
      { step: 1, action: '入浴剤の準備', detail: '死海ソルト200ml×3個＋エプソムソルト×6個を湯船に入れる' },
      { step: 2, action: '入浴', detail: '毎日15〜20分の入浴。温まりやすく冷めにくい' },
      { step: 3, action: '経口Mgと併用', detail: 'クエン酸Mg100を経口でも摂取' },
    ],
    nutrients: ['Mg（死海ソルト＋エプソムソルト）'],
    labTests: [],
    expectedTimeframe: '数日〜数週間で効果実感',
    cautions: ['肌に合わない場合は中止'],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12957822055.html',
    ],
  },
  {
    id: 'insufficient_response',
    keywords: ['効果が出ない', '効果不十分', '改善しない', '効かない', '変化がない'],
    title: 'プロテイン＋ナイアシンアミドで効果不十分な場合',
    category: 'nutrient',
    summary: '70〜80%は3ヶ月で改善。不十分なら Mg100×4を追加。さらにナイアシンアミド→フラッシュフリーナイアシンに変更。',
    protocol: [
      { step: 1, action: '基本の確認', detail: 'プロテイン20g×2、ナイアシンアミド3000mg、C3000mgが飲めているか確認' },
      { step: 2, action: 'Mg追加', detail: 'Mg100×4を追加。お腹が緩くなければ増量可（最大1000〜1200mg）' },
      { step: 3, action: 'ナイアシン変更', detail: '3ヶ月後ならフラッシュフリーナイアシンに変更（フラッシュなし）' },
      { step: 4, action: '鉄の再確認', detail: 'フェリチン150に到達しているか再検査' },
    ],
    nutrients: ['Mg', 'フラッシュフリーナイアシン'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: 'Mg追加後さらに1〜3ヶ月',
    cautions: [],
    sourceUrls: [
      'https://ameblo.jp/kotetsutokumi/entry-12955799554.html',
    ],
  },

  // ==========================================
  // 生活・その他
  // ==========================================
  {
    id: 'brain_fog',
    keywords: ['ブレインフォグ', '頭がぼーっとする', '考えがまとまらない', '判断力低下', '霧がかかったよう'],
    title: 'ブレインフォグ',
    category: 'lifestyle',
    summary: 'ブレインフォグは鉄タンパク不足の代表的なサイン。プロテイン＋オメガ3で改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日' },
      { step: 2, action: 'オメガ3', detail: 'EPA+DHA 1000〜2000mg/日。脳の60%は脂質' },
      { step: 3, action: '鉄', detail: 'フェリチン測定→補充' },
      { step: 4, action: 'B群', detail: 'B50×1〜2' },
    ],
    nutrients: ['プロテイン', 'オメガ3', '鉄', 'B群'],
    labTests: ['BUN', 'フェリチン'],
    expectedTimeframe: '1〜3ヶ月',
    cautions: [],
    sourceUrls: [],
  },
  {
    id: 'muscle_weakness',
    keywords: ['筋力低下', '筋肉が落ちた', '体力低下', 'サルコペニア', '筋力不足'],
    title: '筋力低下・体力低下',
    category: 'lifestyle',
    summary: 'たんぱく質が筋肉の材料。プロテイン＋Mg＋D3が基本。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日。筋肉の材料' },
      { step: 2, action: 'Mg', detail: '筋肉の弛緩に必要' },
      { step: 3, action: 'ビタミンD3', detail: '骨・筋肉の維持に必要' },
    ],
    nutrients: ['プロテイン', 'Mg', 'ビタミンD3'],
    labTests: ['BUN', '25(OH)D'],
    expectedTimeframe: '1〜3ヶ月',
    cautions: [],
    sourceUrls: [],
  },

  // ==========================================
  // ブログスクレイピングから追加（2026-03）
  // ==========================================
  {
    id: 'bipolar',
    keywords: ['双極性障害', '躁うつ', '躁鬱', '気分の波', 'bipolar', '躁状態', '鬱状態'],
    title: '双極性障害（躁うつ病）',
    category: 'mental',
    summary: '双極性障害と診断されたケースの多くが、実際には鉄タンパク不足の誤診である可能性。フェリチン改善で薬を全廃できた事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: 'ホエイ20g×2回/日＋高タンパク/低糖質食' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→150未満ならFe36＋フェロミア2T' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×6/日（3000mg/日）' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3/日' },
      { step: 5, action: '減薬は慎重に', detail: '栄養状態改善後、6〜12ヶ月かけて段階的に減薬' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC'],
    labTests: ['フェリチン（150以上目標）', 'BUN（15以上目標）'],
    expectedTimeframe: '栄養改善6ヶ月〜、減薬1〜2年',
    cautions: ['精神科薬を自己判断で中止しないでください', '必ず主治医と相談の上で減薬を進めてください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '40代女性：15年間双極性障害と診断→フェリチン16→254、全薬剤中止し完全回復。20代女性：4種の精神薬を2年かけて全廃、フルタイム勤務復帰',
  },
  {
    id: 'suicidal_ideation',
    keywords: ['希死念慮', '死にたい', '自殺', '自傷', '消えたい', 'suicidal'],
    title: '希死念慮・自殺衝動',
    category: 'mental',
    summary: '鉄タンパク不足が背景にあるケースが多い。プロテイン＋鉄＋ナイアシンアミドで改善事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '10g×2回（飲めない場合は5g×2＋卵3個/日）' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→Fe36開始→フェロミア追加検討' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×3→500mg×6まで段階的に増量' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC'],
    labTests: ['フェリチン', 'BUN'],
    expectedTimeframe: 'フェリチン改善に3〜6ヶ月',
    cautions: ['緊急時は精神科救急・相談窓口に連絡してください', '精神科薬の自己判断中止は危険です', 'いのちの電話: 0570-783-556'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '若年女性：不登校＋希死念慮→フェリチン53→155、頭痛消失、気分完全改善、復学計画開始',
  },
  {
    id: 'tics',
    keywords: ['チック', 'チック症', '瞬き', 'まばたき', 'ため息', '首振り', '音声チック', 'tics'],
    title: 'チック症',
    category: 'child',
    summary: '鉄タンパク＋ナイアシンアミド＋Mgで改善する事例が多数報告。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '年齢に応じた量（6歳以下5-10g×2、7歳以上10-15g×2）' },
      { step: 2, action: '鉄', detail: 'インクレミン10ml＋NOW Iron 27mg' },
      { step: 3, action: 'ナイアシンアミド/フラッシュフリーナイアシン', detail: '6歳以下500mg×2-3、7歳以上500mg×4-6' },
      { step: 4, action: 'マグネシウム', detail: 'Mg100×2-4＋死海の塩入浴' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'Mg'],
    labTests: ['フェリチン', 'BUN'],
    expectedTimeframe: '数ヶ月〜1年半で改善報告あり',
    cautions: ['サプリ中止で再発した事例あり。継続が重要'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '2歳男児：まばたき＋ため息→プロテイン＋鉄＋ナイアシンで12-18ヶ月で消失',
  },
  {
    id: 'rls',
    keywords: ['むずむず脚', 'むずむず脚症候群', 'レストレスレッグス', 'RLS', '足がむずむず', '足の不快感'],
    title: 'むずむず脚症候群（RLS）',
    category: 'physical',
    summary: '鉄不足＋Mg不足が主な原因。フェリチン改善で4週間で解消した事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '10g×2回/日から開始' },
      { step: 2, action: '鉄', detail: 'Fe36＋フェロミア。フェリチン150以上を目標' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×6/日' },
      { step: 4, action: 'Mg', detail: 'Mg100×2-4/日' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'Mg'],
    labTests: ['フェリチン', 'BUN'],
    expectedTimeframe: '4週間〜3ヶ月',
    cautions: [],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '20代後半女性：フェリチン27→95、BUN 7.8→17.7、RLS 4週間で解消、復職',
  },
  {
    id: 'hypertension',
    keywords: ['高血圧', '血圧が高い', '血圧', 'hypertension'],
    title: '高血圧',
    category: 'physical',
    summary: 'Mg不足が主因の一つ。高タンパク/低糖質食＋Mg大量＋良質な塩で改善。',
    protocol: [
      { step: 1, action: '食事改善', detail: '高タンパク/低糖質食。植物油→バター・ラードに変更' },
      { step: 2, action: '良質な塩', detail: 'ぬちまーす/雪塩（Mg・K豊富）に変更。朝5gを白湯に' },
      { step: 3, action: 'Mg大量', detail: 'Mg100×4-6（最大1200-2400mg/日）＋死海の塩入浴' },
      { step: 4, action: 'ビタミンC＋E', detail: 'C1000×6＋E400' },
    ],
    nutrients: ['Mg', 'ビタミンC', 'ビタミンE', '良質な塩（ぬちまーす）'],
    labTests: ['血圧測定', 'Mg値'],
    expectedTimeframe: '数週間〜数ヶ月',
    cautions: ['降圧薬服用中の方は自己判断で中止しないでください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'arrhythmia',
    keywords: ['不整脈', '動悸', '心臓がドキドキ', '心房細動', '期外収縮', 'arrhythmia'],
    title: '不整脈・動悸',
    category: 'physical',
    summary: 'Mg不足でK-Na-Caバランスが崩れることが原因。Mgとプロテインで改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日＋低糖質食' },
      { step: 2, action: 'Mg', detail: 'クエン酸マグネシウム100mg×4-6/日' },
      { step: 3, action: 'ビタミンC＋E', detail: 'C1000×3＋E400' },
      { step: 4, action: 'Mg入浴', detail: '死海の塩200ml×3＋エプソムソルト30g×6' },
    ],
    nutrients: ['Mg', 'プロテイン', 'ビタミンC', 'ビタミンE'],
    labTests: ['Mg値', '心電図'],
    expectedTimeframe: '数週間〜数ヶ月',
    cautions: ['心臓の持病がある方は必ず主治医に相談してください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'atopic_dermatitis',
    keywords: ['アトピー', 'アトピー性皮膚炎', '湿疹', 'かゆみ', '肌荒れ', 'atopic'],
    title: 'アトピー性皮膚炎',
    category: 'physical',
    summary: 'プロテイン＋ナイアシンアミド＋高用量C＋E＋グルタミン＋Mg入浴。経口ナイアシンアミドが外用より「圧倒的に効果的」。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日' },
      { step: 2, action: 'ナイアシンアミド', detail: '500mg×6/日（外用より経口が圧倒的に有効）' },
      { step: 3, action: 'ビタミンC高用量', detail: '1000mg×6/日（通常の2倍量）' },
      { step: 4, action: 'ビタミンE', detail: 'E400×3-5/日' },
      { step: 5, action: 'グルタミン＋Mg入浴', detail: 'グルタミン5g×2/日＋死海の塩入浴' },
    ],
    nutrients: ['プロテイン', 'ナイアシンアミド', 'ビタミンC高用量', 'ビタミンE', 'グルタミン', 'D3+K2'],
    labTests: ['フェリチン', 'BUN', 'IgE'],
    expectedTimeframe: 'かゆみ改善3ヶ月、肌色回復8ヶ月',
    cautions: ['ステロイド外用薬を自己判断で中止しないでください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '50代女性：生涯アトピー→3ヶ月でかゆみ大幅改善、8ヶ月で肌色回復、花粉症も解消',
  },
  {
    id: 'asthma',
    keywords: ['喘息', 'ぜんそく', '気管支喘息', '咳', '気管支炎', '慢性気管支炎', 'asthma'],
    title: '喘息・慢性気管支炎',
    category: 'physical',
    summary: 'ビタミンA＋D3＋K2で発作がなくなったとの報告多数。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2回/日＋高タンパク食' },
      { step: 2, action: 'ビタミンA', detail: '2000IU×3-4/日' },
      { step: 3, action: 'ビタミンD3＋K2', detail: 'D3 10,000IU＋MK-7 300mcg' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3/日' },
    ],
    nutrients: ['プロテイン', 'ビタミンA', 'ビタミンD3', 'K2(MK-7)', 'ビタミンC'],
    labTests: ['25(OH)D', 'BUN'],
    expectedTimeframe: '数週間〜数ヶ月',
    cautions: ['吸入薬の自己判断中止は危険です'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'canker_sores',
    keywords: ['口内炎', 'アフタ', '口の中が痛い', '舌が痛い'],
    title: '口内炎',
    category: 'physical',
    summary: 'B群＋亜鉛で改善。B50×2＋プロマック2Tが基本。',
    protocol: [
      { step: 1, action: 'B群', detail: 'B50×2/日' },
      { step: 2, action: '亜鉛', detail: 'プロマック2T（または亜鉛サプリ）' },
    ],
    nutrients: ['B群(B50)', '亜鉛'],
    labTests: ['ALP（低値は亜鉛不足）'],
    expectedTimeframe: '数日〜1週間',
    cautions: [],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'growing_pains',
    keywords: ['成長痛', '足が痛い', '膝が痛い', '子供の痛み'],
    title: '成長痛',
    category: 'child',
    summary: 'Mg不足が主因。プロテイン＋Mg（経口＋入浴）＋D3で改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '年齢に応じた量' },
      { step: 2, action: 'Mg', detail: '経口Mg100×2-4＋死海の塩入浴' },
      { step: 3, action: 'D3＋K2', detail: '骨の成長サポート' },
    ],
    nutrients: ['プロテイン', 'Mg', 'ビタミンD3', 'K2'],
    labTests: [],
    expectedTimeframe: '1ヶ月以内で改善する例が多い',
    cautions: [],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'short_stature',
    keywords: ['低身長', '身長が伸びない', '身長', '成長', '背が低い'],
    title: '低身長・成長サポート',
    category: 'child',
    summary: 'プロテイン＋鉄＋アルギニン＋D3で成長を促進。6ヶ月で5cm伸びた事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '15g×2/日' },
      { step: 2, action: '鉄', detail: 'インクレミン＋ESポリタミン' },
      { step: 3, action: 'ナイアシンアミド＋C', detail: 'ナイアシンアミド×4＋C1000×2＋E400' },
      { step: 4, action: 'アルギニン＋D3', detail: 'AAKG 2g＋D3+K2（成長ホルモンサポート）' },
      { step: 5, action: 'グルタミン＋Mg', detail: 'グルタミン5g＋Mg100×2' },
    ],
    nutrients: ['プロテイン', '鉄', 'アルギニン', 'ビタミンD3', 'K2', 'グルタミン', 'Mg'],
    labTests: ['フェリチン', 'BUN', '成長ホルモン'],
    expectedTimeframe: '6ヶ月で5cm成長した事例あり',
    cautions: ['男児は身長の伸びが止まる16-18歳まで鉄継続が重要'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '男児ADHD+低身長：131cm→165cm（+34cm）、完全出席達成',
  },
  {
    id: 'flu_prevention',
    keywords: ['インフルエンザ', 'インフル', '風邪予防', '免疫', '感染予防', '風邪'],
    title: 'インフルエンザ・風邪予防',
    category: 'lifestyle',
    summary: 'プロテイン＋鉄＋ナイアシンアミド＋Cで免疫力向上。「クラスで唯一罹らない」との報告多数。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2/日' },
      { step: 2, action: '鉄', detail: 'フェリチン150以上を維持' },
      { step: 3, action: 'ナイアシンアミド', detail: '500mg×6/日' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3/日（流行時は増量可）' },
    ],
    nutrients: ['プロテイン', '鉄', 'ナイアシンアミド', 'ビタミンC'],
    labTests: ['フェリチン'],
    expectedTimeframe: '継続摂取で免疫力維持',
    cautions: [],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'constipation_detail',
    keywords: ['便秘', '便通', 'お通じ', '排便'],
    title: '便秘（詳細プロトコル）',
    category: 'physical',
    summary: '80-90%はMg不足、5-10%はプロテイン不足、5-10%はビタミンC不足が原因。',
    protocol: [
      { step: 1, action: 'Mg（80-90%の主因）', detail: 'Mg100×4→800-1200mgまで増量。毎日排便があるまで増量' },
      { step: 2, action: 'プロテイン（5-10%）', detail: 'Mg不足でない場合、プロテイン20g×2で改善' },
      { step: 3, action: 'ビタミンC（5-10%）', detail: 'Mg・プロテインで改善しない場合、C1000×6-9' },
    ],
    nutrients: ['Mg', 'プロテイン', 'ビタミンC'],
    labTests: [],
    expectedTimeframe: '数日〜数週間',
    cautions: ['下痢になったらMg減量。適正量まで調整'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'gambling_addiction',
    keywords: ['ギャンブル依存', 'パチンコ', '競馬', '依存症', 'ギャンブル', '衝動'],
    title: 'ギャンブル依存・衝動性',
    category: 'mental',
    summary: 'ナイアシンアミドが衝動性を抑制。プロテイン＋低糖質食＋ナイアシンアミドで改善。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2/日＋低糖質食' },
      { step: 2, action: 'ナイアシンアミド', detail: '500mg×6/日（分三摂取）' },
    ],
    nutrients: ['プロテイン', 'ナイアシンアミド'],
    labTests: [],
    expectedTimeframe: '数週間〜数ヶ月',
    cautions: ['依存症の専門的支援も並行して利用してください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'down_syndrome',
    keywords: ['ダウン症', 'ダウン症候群', '21トリソミー', 'Down'],
    title: 'ダウン症',
    category: 'child',
    summary: 'プロテイン＋フラッシュフリーナイアシン＋Mgで活発性・反応性が改善した事例あり。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '5g×2/日' },
      { step: 2, action: 'フラッシュフリーナイアシン', detail: '640mg×2/日' },
      { step: 3, action: 'Mg', detail: 'Mg100×2/日' },
      { step: 4, action: '鉄', detail: '15mg×1/日' },
      { step: 5, action: 'ESポリタミン＋C', detail: '安定後に追加' },
    ],
    nutrients: ['プロテイン', 'フラッシュフリーナイアシン', 'Mg', '鉄', 'ビタミンC'],
    labTests: ['フェリチン', 'BUN'],
    expectedTimeframe: '数ヶ月で活発性改善の報告',
    cautions: ['主治医と相談の上で開始してください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '4歳男児：活発性が大幅に向上、運動能力改善、声かけへの反応改善',
  },
  {
    id: 'cholesterol',
    keywords: ['コレステロール', 'LDL', '脂質異常', '高脂血症', 'スタチン'],
    title: 'LDLコレステロール',
    category: 'lifestyle',
    summary: 'LDL190未満は治療不要（米国基準）。下げたい場合はナイアシンアミド→フラッシュフリーナイアシンへの移行プロトコル。',
    protocol: [
      { step: 1, action: '1-3ヶ月目', detail: 'ナイアシンアミド500mg×6/日で耐性構築' },
      { step: 2, action: '移行期', detail: 'ナイアシンアミド×3＋フラッシュフリー×3/日' },
      { step: 3, action: '維持期', detail: 'フラッシュフリーナイアシン×6/日を6ヶ月継続' },
    ],
    nutrients: ['ナイアシンアミド', 'フラッシュフリーナイアシン'],
    labTests: ['LDLコレステロール', 'HDL', 'GOT/GPT'],
    expectedTimeframe: '6ヶ月〜',
    cautions: ['ナイアシンでGOT/GPTが一時的に2-3倍上昇するが肝障害ではない', '採血5日前にナイアシン中止で正常化', 'レシチン1200mg併用で予防可'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'obesity',
    keywords: ['肥満', 'ダイエット', '太り過ぎ', '痩せたい', '体重', '体脂肪'],
    title: '肥満・減量',
    category: 'lifestyle',
    summary: '栄養不足で脂肪代謝（クエン酸回路）が回らないことが根本原因。鉄＋B群＋Mg＋プロテインが鍵。',
    protocol: [
      { step: 1, action: '高タンパク/低糖質食', detail: 'プロテイン20g×2/日。糖質を1/3に削減' },
      { step: 2, action: '鉄', detail: 'フェリチン測定→150以上を目標（脂肪燃焼に必須）' },
      { step: 3, action: 'B群＋Mg', detail: 'B50×1-2＋Mg100×4（クエン酸回路の補酵素）' },
      { step: 4, action: 'ビタミンC', detail: '1000mg×3/日' },
    ],
    nutrients: ['プロテイン', '鉄', 'B群', 'Mg', 'ビタミンC'],
    labTests: ['フェリチン', 'BUN', '血糖値', 'HbA1c'],
    expectedTimeframe: '3〜6ヶ月',
    cautions: ['急激な糖質制限は低血糖に注意。段階的に減らすこと'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
    caseStudy: '男性教師：ナイアシンアミド＋低糖質→体重66→60kg、降圧薬・スタチンも不要に',
  },
  {
    id: 'migraine_detail',
    keywords: ['片頭痛', '偏頭痛', 'migraine', '頭痛薬が効かない', 'ズキズキ'],
    title: '片頭痛（Mg不足型）',
    category: 'physical',
    summary: '片頭痛の主因はMg不足。血管弛緩・神経伝達物質調整・血小板凝集抑制でMgが作用。月経前に悪化するのはエストロゲン変動でMgが骨/筋肉に移動するため。',
    protocol: [
      { step: 1, action: 'Mg', detail: 'クエン酸Mg 100mg×4-6/日（最大耐容量まで）' },
      { step: 2, action: 'プロテイン', detail: '20g×2/日＋低糖質食' },
      { step: 3, action: 'Mg入浴', detail: '死海の塩＋エプソムソルト入浴' },
    ],
    nutrients: ['Mg', 'プロテイン'],
    labTests: ['Mg値'],
    expectedTimeframe: '数週間〜数ヶ月',
    cautions: ['頭痛が続く場合は脳神経外科を受診してください'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
  {
    id: 'parkinson',
    keywords: ['パーキンソン', 'パーキンソン病', '振戦', '手の震え', 'Parkinson'],
    title: 'パーキンソン病',
    category: 'physical',
    summary: 'グルタチオンIV＋Mg入浴＋メガビタミンで運動機能改善の報告。入浴翌日に動きやすくなる。',
    protocol: [
      { step: 1, action: 'プロテイン', detail: '20g×2/日＋高タンパク/低糖質食' },
      { step: 2, action: 'Mg入浴', detail: '死海の塩＋エプソムソルト入浴（入浴翌日に改善実感）' },
      { step: 3, action: 'グルタチオンIV', detail: '3週間ごとのB+C+グルタチオン点滴（医療機関にて）' },
      { step: 4, action: 'メガビタミン', detail: '基本サプリスタック継続' },
    ],
    nutrients: ['プロテイン', 'Mg', 'グルタチオン', 'ビタミンC', 'ビタミンB群'],
    labTests: [],
    expectedTimeframe: '入浴は翌日から実感。長期改善は数ヶ月',
    cautions: ['パーキンソン病の主治医と必ず相談してください', 'L-dopa内服中は食事タイミングに注意'],
    sourceUrls: ['https://ameblo.jp/kotetsutokumi/'],
  },
];

/**
 * キーワード検索関数
 */
export function searchKnowledge(query: string): KnowledgeEntry[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  return knowledgeBase
    .map((entry) => {
      let score = 0;
      // タイトルに含まれる場合は高スコア
      if (entry.title.toLowerCase().includes(q)) score += 10;
      // キーワードに完全一致
      for (const kw of entry.keywords) {
        if (kw.toLowerCase() === q) { score += 15; break; }
        if (kw.toLowerCase().includes(q)) score += 5;
      }
      // サマリーに含まれる
      if (entry.summary.toLowerCase().includes(q)) score += 3;
      // 改善事例に含まれる
      if (entry.caseStudy?.toLowerCase().includes(q)) score += 2;
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
}

/**
 * カテゴリ別に取得
 */
export function getByCategory(category: KnowledgeEntry['category']): KnowledgeEntry[] {
  return knowledgeBase.filter((e) => e.category === category);
}

/**
 * カテゴリラベル
 */
export const categoryLabels: Record<KnowledgeEntry['category'], string> = {
  mental: 'メンタル',
  physical: '身体',
  child: '小児・発達',
  female: '女性',
  lifestyle: '生活・その他',
  nutrient: '栄養素・食事ガイド',
};

export const categoryIcons: Record<KnowledgeEntry['category'], string> = {
  mental: '🧠',
  physical: '💪',
  child: '👶',
  female: '🌸',
  lifestyle: '🏠',
  nutrient: '💊',
};
