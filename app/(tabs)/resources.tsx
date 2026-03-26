import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { seedContent, youtubeVideos, recommendedProteins } from '../../src/data/seedContent';
import { Card } from '../../src/components/Card';
import { DISCLAIMER } from '../../src/engine/safetyGate';
import { buildIHerbUrl, buildAmazonUrl, getIHerbReferralCode } from '../../src/utils/linkBuilder';
import { supplementInfo } from '../../src/data/supplementRules';
import { blogArticleLinks, stepByStepApproach, recommendedLabTests } from '../../src/data/blogProtocols';
import { colors, fontSize, spacing } from '../../src/constants/theme';
import { AdBanner } from '../../src/components/AdBanner';
import { SupplementCategory } from '../../src/types';

const categoryLabels: Partial<Record<string, string>> = {
  protein: 'プロテイン',
  vitamin_c: 'ビタミンC',
  vitamin_d3: 'ビタミンD3',
  vitamin_b_complex: 'ビタミンB群',
  vitamin_b12_candidate: 'ビタミンB12',
  magnesium: 'マグネシウム',
  zinc: '亜鉛',
  omega_3: 'オメガ3',
  iron_candidate: '鉄',
  niacinamide: 'ナイアシンアミド',
};

export default function ResourcesScreen() {
  const [filter, setFilter] = useState<string | null>(null);
  const referralCode = getIHerbReferralCode();

  const categories = [...new Set(seedContent.iherb.products.map((p) => p.category))];
  const filteredProducts = filter
    ? seedContent.iherb.products.filter((p) => p.category === filter)
    : seedContent.iherb.products;

  const copyCode = async () => {
    await Clipboard.setStringAsync(referralCode);
    Alert.alert('コピーしました', `紹介コード: ${referralCode}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Disclaimer */}
      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>{DISCLAIMER}</Text>
      </View>

      {/* Recommended Proteins */}
      <Card title="推奨プロテイン（国内ブランド）">
        <Text style={styles.blogDesc}>
          藤川先生はホエイプロテインを推奨。国内ブランドの以下が推奨品です。{'\n'}
          ※ 20g×2回/日が基本。
        </Text>
        {recommendedProteins.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={styles.bookItem}
            onPress={() => Linking.openURL(p.searchUrl)}
          >
            <Text style={styles.proteinBrand}>{p.brand}</Text>
            <Text style={styles.blogTopic}>{p.note}</Text>
            <Text style={styles.linkText}>Amazonで検索 →</Text>
          </TouchableOpacity>
        ))}
      </Card>

      {/* iHerb Referral Code */}
      <Card title="iHerb 紹介コード">
        <View style={styles.referralBox}>
          <Text style={styles.referralCode}>{referralCode}</Text>
          <TouchableOpacity style={styles.copyBtn} onPress={copyCode}>
            <Text style={styles.copyBtnText}>コピー</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.referralNote}>
          iHerbでの購入時にこのコードを入力すると割引が適用される場合があります
        </Text>
      </Card>

      {/* Ad */}
      <AdBanner />

      {/* iHerb Products */}
      <Card title="サプリ候補一覧（iHerb）">
        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          <TouchableOpacity
            style={[styles.filterBtn, !filter && styles.filterBtnActive]}
            onPress={() => setFilter(null)}
          >
            <Text style={[styles.filterText, !filter && styles.filterTextActive]}>
              すべて
            </Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterBtn, filter === cat && styles.filterBtnActive]}
              onPress={() => setFilter(cat)}
            >
              <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>
                {categoryLabels[cat] || cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filteredProducts.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <Text style={styles.productCategory}>
              {categoryLabels[product.category] || product.category}
              {product.requiresLabCheck && (
                <Text style={styles.labWarning}> ⚠ 検査値確認推奨</Text>
              )}
            </Text>
            <Text style={styles.productTitle}>{product.title}</Text>
            <View style={styles.productActions}>
              <TouchableOpacity
                style={styles.iherbBtn}
                onPress={() => Linking.openURL(buildIHerbUrl(product.url))}
              >
                <Text style={styles.iherbBtnText}>iHerbで見る</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.codeCopyBtn} onPress={copyCode}>
                <Text style={styles.codeCopyText}>紹介コードをコピー</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </Card>

      {/* Blog Articles */}
      <Card title="ブログ記事（参考）">
        <Text style={styles.blogDesc}>
          藤川徳美氏「精神科医こてつ名誉院長のブログ」より。{'\n'}
          ※ 記事内容は参考情報です。実践には専門家の指導が必要です。
        </Text>

        <TouchableOpacity
          style={styles.authorBtn}
          onPress={() => Linking.openURL('https://ameblo.jp/kotetsutokumi/')}
        >
          <Text style={styles.authorBtnText}>ブログトップを見る</Text>
        </TouchableOpacity>

        {blogArticleLinks.slice(0, 10).map((article) => (
          <TouchableOpacity
            key={article.url}
            style={styles.bookItem}
            onPress={() => Linking.openURL(article.url)}
          >
            <Text style={styles.blogArticleDate}>{article.date}</Text>
            <Text style={styles.bookTitle}>{article.title}</Text>
            <Text style={styles.blogTopic}>{article.topic}</Text>
            <Text style={styles.linkText}>記事を読む →</Text>
          </TouchableOpacity>
        ))}
      </Card>

      {/* Step by Step Approach */}
      <Card title="栄養療法の進め方（参考）">
        <Text style={styles.blogDesc}>
          ブログで繰り返し言及されている段階的なアプローチの概要です。
        </Text>
        {stepByStepApproach.map((step) => (
          <View key={step.step} style={styles.stepItem}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNumber}>{step.step}</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDesc}>{step.description}</Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Lab Tests */}
      <Card title="推奨検査項目（参考）">
        <Text style={styles.blogDesc}>
          ブログで頻繁に言及される血液検査項目です。
        </Text>
        {recommendedLabTests.map((test) => (
          <View key={test.name} style={styles.labTestItem}>
            <Text style={styles.labTestName}>{test.name}</Text>
            <Text style={styles.labTestPurpose}>{test.purpose}</Text>
            <Text style={styles.labTestTarget}>目標: {test.targetRange}</Text>
            {'notes' in test && test.notes && (
              <Text style={styles.labTestNote}>{test.notes}</Text>
            )}
          </View>
        ))}
      </Card>

      {/* Ad */}
      <AdBanner />

      {/* YouTube Videos */}
      <Card title="藤川先生の動画（YouTube）">
        <Text style={styles.blogDesc}>
          【健康TV】による藤川徳美先生への単独ロングインタビュー全5回（2021年3月取材）
        </Text>
        {youtubeVideos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.bookItem}
            onPress={() => Linking.openURL(video.url)}
          >
            <View style={styles.videoRow}>
              <Text style={styles.videoIcon}>▶</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.bookTitle}>{video.title}</Text>
                <Text style={styles.blogTopic}>{video.description}</Text>
              </View>
            </View>
            <Text style={styles.linkText}>YouTubeで見る →</Text>
          </TouchableOpacity>
        ))}
      </Card>

      {/* Books */}
      <Card title="参考書籍">
        {seedContent.amazon.books.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={styles.bookItem}
            onPress={() => Linking.openURL(buildAmazonUrl(book.url))}
          >
            <View style={styles.bookRow}>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookTag}>{book.tag}</Text>
            </View>
            <Text style={styles.linkText}>Amazonで見る →</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.authorBtn}
          onPress={() => Linking.openURL(seedContent.amazon.authorPage)}
        >
          <Text style={styles.authorBtnText}>著者ページを見る（Amazon）</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },
  disclaimerBox: {
    backgroundColor: colors.primaryBg,
    padding: spacing.md,
    borderRadius: 10,
    marginBottom: spacing.md,
  },
  disclaimerText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  bookItem: {
    paddingVertical: spacing.sm + 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  bookRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bookTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
    lineHeight: 24,
  },
  bookTag: {
    fontSize: fontSize.xs,
    color: colors.primary,
    backgroundColor: colors.primaryBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
    overflow: 'hidden',
  },
  linkText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    marginTop: 4,
  },
  authorBtn: {
    backgroundColor: colors.primaryBg,
    paddingVertical: spacing.sm + 4,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  authorBtnText: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: '600',
  },
  referralBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  referralCode: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: 2,
  },
  copyBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  copyBtnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: fontSize.md,
  },
  referralNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  filterScroll: {
    marginBottom: spacing.md,
  },
  filterBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  filterBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    fontSize: fontSize.sm,
    color: colors.text,
  },
  filterTextActive: {
    color: colors.white,
    fontWeight: 'bold',
  },
  productCard: {
    backgroundColor: colors.background,
    borderRadius: 10,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  productCategory: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  labWarning: {
    color: colors.warning,
  },
  productTitle: {
    fontSize: fontSize.md,
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  productActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iherbBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  iherbBtnText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: fontSize.sm,
  },
  codeCopyBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  codeCopyText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: fontSize.sm,
  },
  blogDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  blogArticleDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  blogTopic: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  stepBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    marginTop: 2,
  },
  stepNumber: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: fontSize.md,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  stepDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  labTestItem: {
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  labTestName: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.text,
  },
  labTestPurpose: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  labTestTarget: {
    fontSize: fontSize.sm,
    color: colors.primary,
    marginTop: 2,
  },
  labTestNote: {
    fontSize: fontSize.sm,
    color: colors.warning,
    marginTop: 2,
  },
  videoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  videoIcon: {
    fontSize: fontSize.lg,
    color: '#FF0000',
    marginTop: 2,
  },
  proteinBrand: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
});
