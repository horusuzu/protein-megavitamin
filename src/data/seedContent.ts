import { SeedContent } from '../types';

export const seedContent: SeedContent = {
  amazon: {
    authorPage: 'https://www.amazon.co.jp/stores/author/B074W9PKJ6',
    books: [
      {
        id: 'fujikawa-utukeshi-gohan',
        title: 'うつ消しごはん タンパク質と鉄をたっぷり摂れば心と体はみるみる軽くなる！',
        url: 'https://www.amazon.co.jp/dp/4908925402',
        tag: '入門',
      },
      {
        id: 'fujikawa-tensai-gohan',
        title: '親子ではじめる！ 天才ごはん 栄養療法でみるみる脳の働きがよくなる！',
        url: 'https://www.amazon.co.jp/dp/4910818073',
        tag: '親子向け',
      },
      {
        id: 'fujikawa-jibun-de-naoseru',
        title: '医師や薬に頼らない！ すべての不調は自分で治せる',
        url: 'https://www.amazon.co.jp/dp/4908925593',
        tag: '定番',
      },
      {
        id: 'fujikawa-megavitamin',
        title: '心と体を強くする！ メガビタミン健康法',
        url: 'https://www.amazon.co.jp/dp/4908925682',
        tag: 'メガビタミン',
      },
      {
        id: 'fujikawa-anti-aging',
        title: 'お金をかけないアンチエイジング！ 若さを保つ栄養メソッド',
        url: 'https://www.amazon.co.jp/dp/4908925887',
        tag: '応用',
      },
      {
        id: 'fujikawa-no-meds-depression',
        title: '薬に頼らずうつを治す方法',
        url: 'https://www.amazon.co.jp/dp/4866430443',
        tag: '関連書籍',
      },
    ],
  },
  iherb: {
    referralCode: 'EPU1196',
    referralMode: 'show_code_only',
    note: '藤川先生の著書・ブログで推奨されている製品を中心に選定。iHerb商品ページで確認の上ご購入ください。',
    products: [
      // === 鉄（Fe36） ===
      // ブログで「Fe36」「Nowアイアン36」として頻繁に言及
      {
        id: 'iron-now-36',
        category: 'iron_candidate',
        title: 'NOW Foods, Iron（鉄ビスグリシン酸キレート）, 36mg, 90粒',
        url: 'https://jp.iherb.com/pr/now-foods-iron-36-mg-90-veg-capsules/54089',
        requiresLabCheck: true,
      },
      // === ナイアシンアミド ===
      // ブログで「ナイアシンアミド×6」として頻繁に言及
      {
        id: 'niacinamide-now-500',
        category: 'niacinamide',
        title: 'NOW Foods, ナイアシンアミド, 500mg, 100粒',
        url: 'https://jp.iherb.com/pr/now-foods-niacinamide-500-mg-100-veg-capsules/704',
      },
      // ナイアシンアミド 1000mg（×6増量後に便利）
      {
        id: 'niacinamide-now-1000',
        category: 'niacinamide',
        title: 'NOW Foods, ナイアシンアミド, 1000mg, 90粒',
        url: 'https://jp.iherb.com/pr/now-foods-niacinamide-1-000-mg-90-tablets/115910',
      },
      // フラッシュフリーナイアシン（効果不十分時の変更先）
      {
        id: 'niacin-flush-free',
        category: 'niacinamide',
        title: 'NOW Foods, フラッシュフリーナイアシン, 500mg, 180粒',
        url: 'https://jp.iherb.com/pr/now-foods-niacin-flush-free-double-strength-500-mg-180-veg-capsules/24418',
      },
      // === ビタミンC ===
      // ブログで「C1000×3」として頻繁に言及
      {
        id: 'vitamin-c-now-1000-250',
        category: 'vitamin_c',
        title: 'NOW Foods, C-1000, 250粒（大容量）',
        url: 'https://jp.iherb.com/pr/now-foods-c-1000-250-tablets/466',
      },
      // Solaray持続放出型（ブログ参考サイトで推奨）
      {
        id: 'vitamin-c-solaray-1000',
        category: 'vitamin_c',
        title: 'Solaray, 持続放出ビタミンC 1000mg, ローズヒップ＆アセロラ配合, 100粒',
        url: 'https://jp.iherb.com/pr/solaray-timed-release-vitamin-c-with-rose-hip-acerola-1-000-mg-100-tablets/70061',
      },
      // === ビタミンB群（B50コンプレックス） ===
      // ブログで「B50×2」として言及。Solaray B-75が参考サイトで推奨
      {
        id: 'b-complex-solaray-75',
        category: 'vitamin_b_complex',
        title: 'Solaray, B-Complex 75（タイムリリース）, 100粒',
        url: 'https://jp.iherb.com/pr/solaray-vitamin-b-complex-75-timed-release-100-vegcaps/70054',
      },
      // === ビタミンB12 ===
      {
        id: 'b12-now-methyl-5000',
        category: 'vitamin_b12_candidate',
        title: 'NOW Foods, メチルB-12, 5000mcg, 120粒（舌下タブレット）',
        url: 'https://jp.iherb.com/pr/now-foods-methyl-b-12-extra-strength-5-000-mcg-120-lozenges/50697',
      },
      // === マグネシウム ===
      // ブログで「Mg100」として言及
      {
        id: 'magnesium-now-citrate',
        category: 'magnesium',
        title: 'NOW Foods, マグネシウム（クエン酸）, 120粒',
        url: 'https://jp.iherb.com/pr/now-foods-magnesium-citrate-120-veg-capsules/698',
      },
      {
        id: 'magnesium-doctors-best',
        category: 'magnesium',
        title: "Doctor's Best, 高吸収マグネシウム（グリシン酸）, 100mg, 120粒",
        url: 'https://jp.iherb.com/pr/doctor-s-best-high-absorption-magnesium-100-mg-120-tablets/15',
      },
      // === 亜鉛 ===
      // Source Naturals OptiZinc（参考サイトで推奨）
      {
        id: 'zinc-source-naturals',
        category: 'zinc',
        title: 'Source Naturals, OptiZinc（メチオニン酸亜鉛）, 240粒',
        url: 'https://jp.iherb.com/pr/source-naturals-optizinc-240-tablets/1361',
      },
      // === オメガ3 ===
      {
        id: 'omega3-now-ultra',
        category: 'omega_3',
        title: 'NOW Foods, ウルトラオメガ3 フィッシュオイル, EPA500/DHA250, 180粒',
        url: 'https://jp.iherb.com/pr/now-foods-ultra-omega-3-fish-oil-180-softgels/8341',
      },
      // === ビタミンD3 ===
      // ブログで「D3&K2」「D10000」として言及
      {
        id: 'vitamin-d3-now-10000',
        category: 'vitamin_d3',
        title: 'NOW Foods, ビタミンD-3, 10,000IU, 120粒',
        url: 'https://jp.iherb.com/pr/now-foods-vitamin-d-3-high-potency-10-000-iu-120-softgels/52326',
      },
      {
        id: 'vitamin-d3-now-5000',
        category: 'vitamin_d3',
        title: 'NOW Foods, ビタミンD-3, 5,000IU, 240粒',
        url: 'https://jp.iherb.com/pr/now-foods-vitamin-d-3-high-potency-5-000-iu-240-softgels/22335',
      },
      // === ビタミンE ===
      // ブログで「E400×1」として言及
      {
        id: 'vitamin-e-now-400',
        category: 'vitamin_c', // vitamin_eは型にないため
        title: 'NOW Foods, ナチュラルE-400, 混合トコフェロール, 250粒',
        url: 'https://jp.iherb.com/pr/now-foods-e-400-with-mixed-tocopherols-268-mg-400-iu-250-softgels/304',
      },
      // === ビタミンA ===
      {
        id: 'vitamin-a-now-25000',
        category: 'vitamin_c', // vitamin_aは型にないため
        title: 'NOW Foods, ビタミンA, 25,000IU, 250粒',
        url: 'https://jp.iherb.com/pr/now-foods-vitamin-a-25-000-iu-250-softgels/382',
      },
      // === セレン ===
      {
        id: 'selenium-source-naturals',
        category: 'vitamin_c', // seleniumは型にないため
        title: 'Source Naturals, セレン, 200mcg, 120粒',
        url: 'https://jp.iherb.com/pr/source-naturals-selenium-200-mcg-120-tablets/1395',
      },
    ],
  },
  blog: {
    title: '精神科医こてつ名誉院長のブログ',
    url: 'https://ameblo.jp/kotetsutokumi/',
    description: '藤川徳美氏のアメブロ。栄養療法の症例・プロトコルを日々公開。',
  },
};

/**
 * 藤川徳美先生のYouTube動画（インタビュー・解説）
 */
export interface YouTubeVideo {
  id: string;
  title: string;
  url: string;
  description: string;
}

export const youtubeVideos: YouTubeVideo[] = [
  // ── 【健康TV】藤川徳美先生 単独ロングインタビュー全5回（2021年3月取材）──
  {
    id: 'kenko-tv-1',
    title: '【健康TV】藤川徳美先生#1 知らない事だらけ！医者や薬に頼らない健康法を医学博士に聞く',
    url: 'https://www.youtube.com/results?search_query=%E5%81%A5%E5%BA%B7TV+%E8%97%A4%E5%B7%9D%E5%BE%B3%E7%BE%8E+%231',
    description: 'ATPとは、カロリー制限の問題点、ミネラルの多い塩、コレステロールと心の病気の関係、質的栄養失調の概要',
  },
  {
    id: 'kenko-tv-2',
    title: '【健康TV】藤川徳美先生#2 プロテインや鉄の摂り方 リウマチなど女性特有の病気の対処法 がんが進行する前に知っておきたいこと',
    url: 'https://www.youtube.com/results?search_query=%E5%81%A5%E5%BA%B7TV+%E8%97%A4%E5%B7%9D%E5%BE%B3%E7%BE%8E+%232',
    description: '効果的な鉄の摂り方、プロテイン先行摂取、アトピー・リウマチの対処法、がんと糖質の関係、予防は治療より簡単',
  },
  {
    id: 'kenko-tv-3',
    title: '【健康TV】藤川徳美先生#3 うつやパニック障害は栄養療法で薬が要らなくなる',
    url: 'https://www.youtube.com/results?search_query=%E5%81%A5%E5%BA%B7TV+%E8%97%A4%E5%B7%9D%E5%BE%B3%E7%BE%8E+%233',
    description: '「薬に頼るな」「医者に頼るな」の真意、質的栄養失調と症状の関係、フェリチンの重要性、自分の体の弱点を見つける方法',
  },
  {
    id: 'kenko-tv-4',
    title: '【健康TV】藤川徳美先生#4 ADHD注意欠如・多動症が改善する！頭が良くなる！集中力を高める！パフォーマンスが上がる栄養療法',
    url: 'https://m.youtube.com/watch?v=xfACfUw9cbM',
    description: 'こどもの栄養療法、ADHD・多動・癇癪の改善、プロテインの種類と飲ませる時期・量、母親の役割',
  },
  {
    id: 'kenko-tv-5',
    title: '【健康TV】藤川徳美先生#5 糖質制限の始め方（男女別・持病の有無・朝昼晩ごはんの摂り方）と著書の読み方',
    url: 'https://m.youtube.com/watch?v=PKla-dViFuo',
    description: '糖質制限の始め方、男女別の方法、糖尿病持ちと持ちでない人の違い、プロテインの活用法、著書を初級〜上級で紹介',
  },
  // ── その他の関連動画 ──
  {
    id: 'fujikawa-theory-explained',
    title: '藤川理論解説（町田先生推薦）',
    url: 'https://m.youtube.com/watch?v=Fs2W7kDCGwk',
    description: '藤川理論（分子栄養学に基づく栄養療法）のわかりやすい解説動画。質的栄養失調と改善の基本',
  },
];

/**
 * プロテイン推奨品（国内ブランド）
 * 藤川先生はiHerbではなく国内ブランドのホエイプロテインを推奨
 */
export const recommendedProteins = [
  {
    id: 'be-legend',
    brand: 'ビーレジェンド',
    note: '藤川先生が使用・推奨している国内プロテインブランド',
    searchUrl: 'https://www.amazon.co.jp/s?k=%E3%83%93%E3%83%BC%E3%83%AC%E3%82%B8%E3%82%A7%E3%83%B3%E3%83%89+%E3%83%97%E3%83%AD%E3%83%86%E3%82%A4%E3%83%B3',
  },
  {
    id: 'fine-lab',
    brand: 'ファインラボ',
    note: 'WPI（ホエイプロテインアイソレート）。乳糖が少ない',
    searchUrl: 'https://www.amazon.co.jp/s?k=%E3%83%95%E3%82%A1%E3%82%A4%E3%83%B3%E3%83%A9%E3%83%9C+%E3%83%97%E3%83%AD%E3%83%86%E3%82%A4%E3%83%B3',
  },
  {
    id: 'valx',
    brand: 'バルクス（VALX）',
    note: '山本義徳監修。コスパが良い',
    searchUrl: 'https://www.amazon.co.jp/s?k=VALX+%E3%83%97%E3%83%AD%E3%83%86%E3%82%A4%E3%83%B3',
  },
];
