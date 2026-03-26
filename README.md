# Protein + Megavitamin Habit

高たんぱく＋ビタミン/ミネラル習慣化のための記録・教育アプリ（MVP）

> **免責事項**: このアプリは医療行為・診断・治療を目的としたものではありません。栄養や習慣化に関する教育・記録・サポートツールです。体調に不安がある場合は必ず医師・薬剤師・管理栄養士などの専門家にご相談ください。

## セットアップ

```bash
cd protein-megavitamin
npm install
```

## 起動

```bash
# iOS シミュレーター
npx expo start --ios

# Android エミュレーター
npx expo start --android

# Web
npx expo start --web

# Expo Go
npx expo start
```

## 技術スタック

- **Expo** (SDK 55)
- **React Native** + **TypeScript**
- **Expo Router** (ファイルベースルーティング)
- **Zustand** (状態管理)
- **AsyncStorage** (データ永続化)
- **Expo Notifications** (リマインダー通知)
- **Expo Clipboard** (紹介コードコピー)

## ファイル構成

```
app/                    # Expo Router のルート
  _layout.tsx           # ルートレイアウト
  index.tsx             # エントリ（onboarding or home へ遷移）
  onboarding.tsx        # オンボーディング（3ステップ）
  daily-check.tsx       # 毎日のチェック画面
  plan-detail.tsx       # プラン詳細画面
  (tabs)/
    _layout.tsx         # タブレイアウト
    home.tsx            # ホーム画面
    weekly.tsx          # 週間振り返り
    resources.tsx       # 書籍・サプリ情報
    settings.tsx        # 設定画面

src/
  types/index.ts        # 全型定義
  constants/theme.ts    # カラー・フォント・スペーシング
  data/
    seedContent.ts      # Amazon書籍・iHerb商品データ
    symptomConfig.ts    # 症状タグ一覧
    supplementRules.ts  # 症状→サプリのルール定義
    proteinConfig.ts    # プロテイン計算設定
  engine/
    proteinEngine.ts    # プロテイン目標量の計算
    supplementRuleEngine.ts # 症状→サプリ候補の生成
    safetyGate.ts       # 安全ガード判定
  store/
    useAppStore.ts      # Zustand ストア
  utils/
    rounding.ts         # 数値丸め
    linkBuilder.ts      # URL構築（iHerb/Amazon）
    notifications.ts    # 通知スケジュール
    storage.ts          # AsyncStorage ラッパー
    dateUtils.ts        # 日付ユーティリティ
  components/
    Card.tsx            # カード
    CheckItem.tsx       # チェックリストアイテム
    SafetyBanner.tsx    # 安全ガード警告バナー
    SymptomScoreInput.tsx # 症状スコア入力
```

## 編集ガイド

| 変更したいこと | 編集ファイル |
|---|---|
| 症状タグの追加 | `src/data/symptomConfig.ts` + `src/types/index.ts` の `SymptomTag` |
| 症状→サプリのルール | `src/data/supplementRules.ts` |
| プロテイン計算ルール（g/kg） | `src/data/proteinConfig.ts` |
| 参考書籍の追加 | `src/data/seedContent.ts` の `amazon.books` |
| iHerb商品の追加 | `src/data/seedContent.ts` の `iherb.products` |
| iHerb紹介コード | `src/data/seedContent.ts` の `iherb.referralCode` |
| iHerb URL形式（将来） | `src/utils/linkBuilder.ts` の `buildIHerbUrl` |
| 安全ガードの条件 | `src/engine/safetyGate.ts` |
| UI色・サイズ | `src/constants/theme.ts` |

## 安全設計

以下に該当するユーザーには、数値提案を停止し受診推奨を表示:

- 18歳未満
- 妊娠中・授乳中
- 腎疾患・肝疾患
- 鉄過剰・ヘモクロマトーシス既往
- 抗凝固薬使用中
- がん治療中
- てんかん既往
- 重い精神症状・自傷リスク
- サプリで体調悪化歴あり

鉄サプリは貧血系の症状がある場合のみ候補に表示し、必ず「検査値確認推奨」バッジを付与。

## 将来の拡張案

- Firebase / Supabase によるクラウド同期
- 複数プロテイン商品の登録・切替
- CSV / JSON エクスポート（ファイル共有）
- 管理画面 / CMS 連携
- Apple Health / Google Fit 連携
- プッシュ通知の高度なスケジュール管理
