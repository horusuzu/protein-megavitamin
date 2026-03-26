import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { Card } from '../src/components/Card';
import {
  searchKnowledge,
  getByCategory,
  knowledgeBase,
  categoryLabels,
  categoryIcons,
  KnowledgeEntry,
} from '../src/data/knowledgeBase';
import { colors, fontSize, spacing } from '../src/constants/theme';
import { AdBanner } from '../src/components/AdBanner';

const categories = ['mental', 'physical', 'child', 'female', 'lifestyle', 'nutrient'] as const;

export default function SymptomSearchScreen() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const results = useMemo(() => {
    if (query.trim()) {
      return searchKnowledge(query);
    }
    if (selectedCategory) {
      return getByCategory(selectedCategory as KnowledgeEntry['category']);
    }
    return [];
  }, [query, selectedCategory]);

  const showAll = !query.trim() && !selectedCategory;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="症状・病名を入力（例: うつ、パニック、ADHD、冷え）"
          placeholderTextColor={colors.disabled}
          value={query}
          onChangeText={(t) => {
            setQuery(t);
            setSelectedCategory(null);
          }}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              selectedCategory === cat && styles.chipActive,
            ]}
            onPress={() => {
              setSelectedCategory(selectedCategory === cat ? null : cat);
              setQuery('');
            }}
          >
            <Text style={styles.chipIcon}>
              {categoryIcons[cat as KnowledgeEntry['category']]}
            </Text>
            <Text
              style={[
                styles.chipText,
                selectedCategory === cat && styles.chipTextActive,
              ]}
            >
              {categoryLabels[cat as KnowledgeEntry['category']]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Welcome / Instructions */}
      {showAll && (
        <Card title="ブログの知識ベースから検索">
          <Text style={styles.introText}>
            藤川徳美先生のブログ・書籍から構築したナレッジベースです。{'\n\n'}
            症状や病名を入力すると、何をすればいいかがわかります。{'\n\n'}
            カテゴリから選ぶこともできます。
          </Text>
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>検索例</Text>
            {['うつ', 'パニック', 'ADHD', '過食', '冷え', '不眠', '偏食', '便秘', '頭痛', 'フェリチン'].map((ex) => (
              <TouchableOpacity
                key={ex}
                style={styles.exampleChip}
                onPress={() => {
                  setQuery(ex);
                  setSelectedCategory(null);
                }}
              >
                <Text style={styles.exampleChipText}>{ex}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.totalCount}>
            全{knowledgeBase.length}件のナレッジエントリー
          </Text>
        </Card>
      )}

      {/* Results */}
      {results.length > 0 && (
        <Text style={styles.resultCount}>
          {results.length}件の結果
        </Text>
      )}

      {results.map((entry) => {
        const isExpanded = expandedId === entry.id;
        return (
          <TouchableOpacity
            key={entry.id}
            activeOpacity={0.7}
            onPress={() => setExpandedId(isExpanded ? null : entry.id)}
          >
            <View style={[styles.resultCard, isExpanded && styles.resultCardExpanded]}>
              {/* Header */}
              <View style={styles.resultHeader}>
                <Text style={styles.resultCategoryIcon}>
                  {categoryIcons[entry.category]}
                </Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.resultTitle}>{entry.title}</Text>
                  <Text style={styles.resultCategory}>
                    {categoryLabels[entry.category]}
                  </Text>
                </View>
                <Text style={styles.expandArrow}>{isExpanded ? '▲' : '▼'}</Text>
              </View>

              {/* Summary always visible */}
              <Text style={styles.resultSummary}>{entry.summary}</Text>

              {/* Expanded details */}
              {isExpanded && (
                <View style={styles.details}>
                  {/* Protocol Steps */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📋 推奨プロトコル</Text>
                    {entry.protocol.map((p) => (
                      <View key={p.step} style={styles.protocolStep}>
                        <View style={styles.stepBadge}>
                          <Text style={styles.stepNum}>{p.step}</Text>
                        </View>
                        <View style={styles.stepContent}>
                          <Text style={styles.stepAction}>{p.action}</Text>
                          <Text style={styles.stepDetail}>{p.detail}</Text>
                        </View>
                      </View>
                    ))}
                  </View>

                  {/* Nutrients */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>💊 推奨栄養素</Text>
                    <View style={styles.tagRow}>
                      {entry.nutrients.map((n) => (
                        <Text key={n} style={styles.nutrientTag}>{n}</Text>
                      ))}
                    </View>
                  </View>

                  {/* Lab Tests */}
                  {entry.labTests.length > 0 && (
                    <View style={styles.section}>
                      <Text style={styles.sectionTitle}>🔬 推奨検査</Text>
                      {entry.labTests.map((t) => (
                        <Text key={t} style={styles.labTest}>・{t}</Text>
                      ))}
                    </View>
                  )}

                  {/* Timeframe */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>⏱ 期待される改善期間</Text>
                    <Text style={styles.timeframe}>{entry.expectedTimeframe}</Text>
                  </View>

                  {/* Case Study */}
                  {entry.caseStudy && (
                    <View style={[styles.section, styles.caseStudyBox]}>
                      <Text style={styles.sectionTitle}>✨ 改善事例</Text>
                      <Text style={styles.caseStudyText}>{entry.caseStudy}</Text>
                    </View>
                  )}

                  {/* Cautions */}
                  {entry.cautions.length > 0 && (
                    <View style={[styles.section, styles.cautionBox]}>
                      <Text style={styles.cautionTitle}>⚠ 注意</Text>
                      {entry.cautions.map((c, i) => (
                        <Text key={i} style={styles.cautionText}>・{c}</Text>
                      ))}
                    </View>
                  )}

                  {/* Source URLs */}
                  {entry.sourceUrls.length > 0 && (
                    <View style={styles.section}>
                      <Text style={styles.sectionTitle}>📖 出典記事</Text>
                      {entry.sourceUrls.map((url) => (
                        <TouchableOpacity
                          key={url}
                          onPress={() => Linking.openURL(url)}
                        >
                          <Text style={styles.sourceLink}>
                            ブログ記事を読む →
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      {query.trim() && results.length === 0 && (
        <Card>
          <Text style={styles.noResult}>
            「{query}」に一致する情報が見つかりませんでした。{'\n'}
            別のキーワードで検索してみてください。
          </Text>
        </Card>
      )}

      {/* Ad */}
      <AdBanner />

      <Text style={styles.disclaimer}>
        ※ 本情報は藤川徳美先生のブログ・書籍からの参考情報です。{'\n'}
        医療行為ではありません。実践する場合は専門家にご相談ください。
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.sm + 2,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: { fontSize: 18, marginRight: spacing.sm },
  searchInput: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
    paddingVertical: 4,
  },
  clearBtn: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    padding: spacing.xs,
  },

  // Chips
  chipScroll: {
    marginBottom: spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.yellowBg,
    borderColor: colors.yellow,
  },
  chipIcon: { fontSize: 14, marginRight: 4 },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.text,
  },

  // Intro
  introText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  exampleBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  exampleTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
    width: '100%',
    marginBottom: 4,
  },
  exampleChip: {
    backgroundColor: colors.yellowBg,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderWidth: 1,
    borderColor: colors.yellowLight,
  },
  exampleChipText: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: '600',
  },
  totalCount: {
    fontSize: fontSize.sm,
    color: colors.disabled,
    textAlign: 'center',
    marginTop: spacing.md,
  },

  // Results
  resultCount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resultCardExpanded: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  resultCategoryIcon: { fontSize: 22, marginRight: spacing.sm },
  resultTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
  resultCategory: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  expandArrow: {
    fontSize: fontSize.sm,
    color: colors.disabled,
  },
  resultSummary: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: spacing.xs,
  },

  // Details
  details: {
    marginTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.sm,
  },

  // Protocol steps
  protocolStep: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  stepNum: {
    fontSize: fontSize.xs,
    color: colors.white,
    fontWeight: 'bold',
  },
  stepContent: { flex: 1 },
  stepAction: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  stepDetail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    marginTop: 2,
  },

  // Nutrients
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  nutrientTag: {
    fontSize: fontSize.xs,
    color: colors.primary,
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 12,
    fontWeight: '600',
    overflow: 'hidden',
  },

  // Lab tests
  labTest: {
    fontSize: fontSize.sm,
    color: colors.text,
    lineHeight: 22,
  },

  // Timeframe
  timeframe: {
    fontSize: fontSize.md,
    color: colors.accent,
    fontWeight: '600',
    lineHeight: 24,
  },

  // Case study
  caseStudyBox: {
    backgroundColor: colors.yellowBg,
    borderRadius: 10,
    padding: spacing.md,
  },
  caseStudyText: {
    fontSize: fontSize.sm,
    color: colors.text,
    lineHeight: 22,
    fontStyle: 'italic',
  },

  // Cautions
  cautionBox: {
    backgroundColor: colors.dangerBg,
    borderRadius: 10,
    padding: spacing.md,
  },
  cautionTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.danger,
    marginBottom: spacing.xs,
  },
  cautionText: {
    fontSize: fontSize.sm,
    color: colors.danger,
    lineHeight: 22,
  },

  // Sources
  sourceLink: {
    fontSize: fontSize.sm,
    color: colors.primary,
    textDecorationLine: 'underline',
    marginBottom: 4,
  },

  // No result
  noResult: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },

  disclaimer: {
    fontSize: fontSize.sm,
    color: colors.disabled,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 20,
  },
});
