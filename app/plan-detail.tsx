import React from 'react';
import { View, Text, ScrollView, StyleSheet, Switch } from 'react-native';
import { useAppStore } from '../src/store/useAppStore';
import { Card } from '../src/components/Card';
import { SafetyBanner } from '../src/components/SafetyBanner';
import { getActiveWarnings } from '../src/engine/safetyGate';
import { symptomLabelMap } from '../src/data/symptomConfig';
import { symptomSupplementRules, supplementInfo } from '../src/data/supplementRules';
import { colors, fontSize, spacing } from '../src/constants/theme';

const timeSlotLabels = { morning: '朝', noon: '昼', evening: '夜', bedtime: '就寝前' };

export default function PlanDetailScreen() {
  const {
    profile,
    safetyFlags,
    isSafetyBlocked,
    proteinPlan,
    supplementSuggestions,
    disabledCategories,
    toggleCategory,
  } = useAppStore();

  const warnings = getActiveWarnings(safetyFlags);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {isSafetyBlocked && <SafetyBanner warnings={warnings} />}

      {/* Protein Details */}
      {!isSafetyBlocked && proteinPlan && (
        <Card title="プロテイン計算">
          <View style={styles.row}>
            <Text style={styles.label}>目標たんぱく質</Text>
            <Text style={styles.value}>{proteinPlan.targetProteinG}g/日</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>食事からの推定</Text>
            <Text style={styles.value}>{proteinPlan.estimatedFoodProteinG}g</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>不足分</Text>
            <Text style={styles.value}>{proteinPlan.supplementProteinG}g</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>必要なプロテイン杯数</Text>
            <Text style={[styles.value, { color: colors.primary, fontWeight: 'bold' }]}>
              {proteinPlan.scoopsNeeded}杯
            </Text>
          </View>
          <Text style={styles.productNote}>
            使用商品: {proteinPlan.productUsed.title}
            {'\n'}（1杯 {proteinPlan.productUsed.proteinPerServingG}g）
          </Text>

          <View style={styles.doseBox}>
            <Text style={styles.doseTitle}>飲み方</Text>
            <Text style={styles.doseText}>
              水または牛乳200mlに20gを溶かして飲む{'\n'}
              朝1杯・夕1杯が基本。食事の30分前または間食として
            </Text>
          </View>
        </Card>
      )}

      {/* Detailed Supplement Guide */}
      {!isSafetyBlocked && supplementSuggestions.length > 0 && (
        <Card title="サプリ詳細ガイド（量・質・飲み方）">
          <Text style={styles.guideIntro}>
            あなたの不調に合わせた候補サプリの詳細情報です。{'\n'}
            ※ 参考値です。体調を見ながら調整してください。
          </Text>

          {supplementSuggestions.map((s) => {
            const isEnabled = !disabledCategories.includes(s.category);
            return (
              <View
                key={s.category}
                style={[
                  styles.doseCard,
                  s.requiresLabCheck && styles.doseCardWarning,
                  !isEnabled && styles.doseCardDisabled,
                ]}
              >
                <View style={styles.doseCardHeader}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.suppHeader}>
                      <Text style={styles.suppLabel}>{s.label}</Text>
                      {s.requiresLabCheck && (
                        <Text style={styles.labBadge}>検査推奨</Text>
                      )}
                    </View>
                    <Text style={styles.suppPurpose}>{s.purpose}</Text>
                  </View>
                  <Switch
                    value={isEnabled}
                    onValueChange={() => toggleCategory(s.category)}
                    trackColor={{ true: colors.primaryLight, false: colors.border }}
                    thumbColor={colors.white}
                  />
                </View>

                {isEnabled && (
                  <View style={styles.doseDetails}>
                    {/* Daily dose */}
                    <View style={styles.doseRow}>
                      <Text style={styles.doseIcon}>💊</Text>
                      <View style={styles.doseContent}>
                        <Text style={styles.doseLabel}>1日の量（参考）</Text>
                        <Text style={styles.doseValue}>{s.dailyDose || '—'}</Text>
                      </View>
                    </View>

                    {/* Quality */}
                    <View style={styles.doseRow}>
                      <Text style={styles.doseIcon}>✅</Text>
                      <View style={styles.doseContent}>
                        <Text style={styles.doseLabel}>推奨品質・形態</Text>
                        <Text style={styles.doseValue}>{s.quality || '—'}</Text>
                      </View>
                    </View>

                    {/* How to take */}
                    <View style={styles.doseRow}>
                      <Text style={styles.doseIcon}>⏰</Text>
                      <View style={styles.doseContent}>
                        <Text style={styles.doseLabel}>飲み方</Text>
                        <Text style={styles.doseValue}>{s.howToTake || '—'}</Text>
                      </View>
                    </View>

                    {/* Timing */}
                    <View style={styles.doseRow}>
                      <Text style={styles.doseIcon}>🕐</Text>
                      <View style={styles.doseContent}>
                        <Text style={styles.doseLabel}>タイミング</Text>
                        <Text style={styles.doseValue}>
                          {s.timing.map((t) => timeSlotLabels[t as keyof typeof timeSlotLabels]).join('・')}
                        </Text>
                      </View>
                    </View>

                    {s.caution && (
                      <View style={styles.cautionBox}>
                        <Text style={styles.cautionText}>⚠ {s.caution}</Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </Card>
      )}

      {/* How suggestions were derived */}
      {!isSafetyBlocked && profile && profile.symptoms.length > 0 && (
        <Card title="不調→サプリ候補の対応">
          {profile.symptoms.map((symptom) => {
            const rule = symptomSupplementRules.find((r) => r.symptom === symptom);
            if (!rule) return null;
            return (
              <View key={symptom} style={styles.mappingItem}>
                <Text style={styles.mappingSymptom}>
                  {symptomLabelMap[symptom]}
                </Text>
                <View style={styles.mappingCats}>
                  {rule.categories.map((c) => {
                    const info = supplementInfo[c.category];
                    return (
                      <Text key={c.category} style={styles.mappingCat}>
                        → {info?.label || c.category}（{info?.dailyDose || '—'}）
                      </Text>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </Card>
      )}

      <Text style={styles.disclaimerSmall}>
        ※ サプリは候補の提示であり、効果や安全性を保証するものではありません。{'\n'}
        用量は参考値です。体質や服薬状況に応じて専門家にご相談ください。
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: { fontSize: fontSize.md, color: colors.text },
  value: { fontSize: fontSize.md, color: colors.text },
  productNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 20,
  },

  // Dose box in protein section
  doseBox: {
    backgroundColor: colors.primaryBg,
    borderRadius: 8,
    padding: spacing.sm + 4,
    marginTop: spacing.md,
  },
  doseTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  doseText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },

  // Guide
  guideIntro: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },

  // Dose cards
  doseCard: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  doseCardWarning: {
    backgroundColor: colors.warningBg,
    borderColor: colors.warning,
  },
  doseCardDisabled: {
    opacity: 0.5,
  },
  doseCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  suppHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 2,
  },
  suppLabel: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.text,
  },
  labBadge: {
    fontSize: fontSize.xs,
    color: colors.white,
    backgroundColor: colors.warning,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  suppPurpose: { fontSize: fontSize.sm, color: colors.textSecondary },

  // Dose details
  doseDetails: {
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  doseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  doseIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
    marginTop: 2,
  },
  doseContent: { flex: 1 },
  doseLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  doseValue: {
    fontSize: fontSize.sm,
    color: colors.text,
    lineHeight: 20,
  },
  cautionBox: {
    backgroundColor: colors.dangerBg,
    borderRadius: 8,
    padding: spacing.sm,
    marginTop: spacing.xs,
  },
  cautionText: {
    fontSize: fontSize.sm,
    color: colors.danger,
    lineHeight: 20,
  },

  // Mapping
  mappingItem: {
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  mappingSymptom: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  mappingCats: { paddingLeft: spacing.sm },
  mappingCat: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },

  disclaimerSmall: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 20,
  },
});
