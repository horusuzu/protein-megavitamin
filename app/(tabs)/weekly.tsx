import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { Card } from '../../src/components/Card';
import { getLast7Days, formatDateShort } from '../../src/utils/dateUtils';
import { symptomLabelMap } from '../../src/data/symptomConfig';
import {
  calculateStats,
  getUnlockedAchievements,
  achievements,
  getLevel,
} from '../../src/engine/achievementEngine';
import { colors, fontSize, spacing } from '../../src/constants/theme';
import { AdBanner } from '../../src/components/AdBanner';
import { SymptomTag } from '../../src/types';

export default function WeeklyScreen() {
  const { dailyLogs, profile } = useAppStore();
  const [reflection, setReflection] = useState('');

  const last7 = getLast7Days();
  const stats = calculateStats(dailyLogs);
  const level = getLevel(stats.totalDays);
  const unlocked = getUnlockedAchievements(stats);

  // Calculate achievement per day
  const dailyRates = last7.map((date) => {
    const log = dailyLogs[date];
    if (!log) return 0;
    const slots = Object.values(log.slots).filter(Boolean).length;
    const protein = log.proteinDone ? 1 : 0;
    return Math.round(((slots + protein) / 5) * 100);
  });

  const avgRate = dailyRates.length > 0
    ? Math.round(dailyRates.reduce((a, b) => a + b, 0) / dailyRates.length)
    : 0;

  // Symptom trends for last 7 days
  const symptoms = profile?.symptoms || [];
  const symptomTrends: Record<string, (number | null)[]> = {};
  for (const symptom of symptoms) {
    symptomTrends[symptom] = last7.map((date) => {
      const log = dailyLogs[date];
      return log?.symptomScores[symptom] ?? null;
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Level & Stats */}
      <View style={styles.levelBanner}>
        <View style={styles.levelLeft}>
          <Text style={styles.levelIcon}>
            {level.level >= 6 ? '👑' : level.level >= 4 ? '⭐' : '🌱'}
          </Text>
          <View>
            <Text style={styles.levelText}>Lv.{level.level} {level.title}</Text>
            <View style={styles.miniBar}>
              <View style={[styles.miniBarFill, { width: `${level.progress}%` }]} />
            </View>
          </View>
        </View>
        <View style={styles.statsCompact}>
          <Text style={styles.statsCompactNum}>{stats.totalDays}</Text>
          <Text style={styles.statsCompactLabel}>累計日数</Text>
        </View>
      </View>

      <Card title="週間サマリー">
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.currentStreak}</Text>
            <Text style={styles.statLabel}>連続日数</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{avgRate}%</Text>
            <Text style={styles.statLabel}>7日平均達成率</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.perfectDays}</Text>
            <Text style={styles.statLabel}>パーフェクト日</Text>
          </View>
        </View>
      </Card>

      <Card title="7日間の達成率">
        <View style={styles.chartRow}>
          {last7.map((date, i) => {
            const isPerfect = dailyRates[i] === 100;
            return (
              <View key={date} style={styles.chartCol}>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${Math.max(dailyRates[i], 4)}%`,
                        backgroundColor:
                          isPerfect
                            ? colors.accent
                            : dailyRates[i] >= 80
                            ? colors.checkGreen
                            : dailyRates[i] >= 40
                            ? colors.primaryLight
                            : colors.border,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.chartDate}>{formatDateShort(date)}</Text>
                <Text style={[styles.chartRate, isPerfect && styles.chartRatePerfect]}>
                  {isPerfect ? '🎉' : `${dailyRates[i]}%`}
                </Text>
              </View>
            );
          })}
        </View>
      </Card>

      {/* All Achievements */}
      <Card title={`実績バッジ（${unlocked.length}/${achievements.length}）`}>
        <View style={styles.badgeGrid}>
          {achievements.map((a) => {
            const isUnlocked = unlocked.some((u) => u.id === a.id);
            return (
              <View
                key={a.id}
                style={[styles.badge, !isUnlocked && styles.badgeLocked]}
              >
                <Text style={[styles.badgeIcon, !isUnlocked && styles.badgeIconLocked]}>
                  {a.icon}
                </Text>
                <Text style={[styles.badgeTitle, !isUnlocked && styles.badgeTitleLocked]}>
                  {a.title}
                </Text>
                {isUnlocked && (
                  <Text style={styles.badgeCheck}>✓</Text>
                )}
              </View>
            );
          })}
        </View>
      </Card>

      {symptoms.length > 0 && (
        <Card title="不調スコアの推移（1=良い 5=悪い）">
          {symptoms.map((symptom) => {
            const trend = symptomTrends[symptom];
            if (!trend) return null;
            const values = trend.filter((v): v is number => v !== null);
            const avg = values.length > 0
              ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)
              : '-';
            return (
              <View key={symptom} style={styles.trendRow}>
                <Text style={styles.trendLabel}>{symptomLabelMap[symptom as SymptomTag]}</Text>
                <View style={styles.trendValues}>
                  {trend.map((v, i) => (
                    <Text key={i} style={styles.trendValue}>
                      {v !== null ? v : '-'}
                    </Text>
                  ))}
                </View>
                <Text style={styles.trendAvg}>平均 {avg}</Text>
              </View>
            );
          })}
        </Card>
      )}

      {/* 7-day diary list */}
      <Card title="ひとこと日記（7日分）">
        {last7.map((date) => {
          const log = dailyLogs[date];
          const note = log?.note;
          return (
            <View key={date} style={styles.diaryRow}>
              <Text style={styles.diaryDate}>{formatDateShort(date)}</Text>
              <Text style={note ? styles.diaryNote : styles.diaryEmpty}>
                {note || '—'}
              </Text>
            </View>
          );
        })}
      </Card>

      <Card title="振り返りメモ">
        <TextInput
          style={styles.reflectionInput}
          multiline
          placeholder="今週はどうでしたか？"
          placeholderTextColor={colors.disabled}
          value={reflection}
          onChangeText={setReflection}
        />
      </Card>

      {/* Ad */}
      <AdBanner />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },

  // Level banner
  levelBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.yellowBg,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.yellowLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  levelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  levelIcon: { fontSize: 28 },
  levelText: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.primary,
  },
  miniBar: {
    width: 100,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 4,
  },
  miniBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  statsCompact: { alignItems: 'center' },
  statsCompactNum: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.text,
  },
  statsCompactLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },

  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: { alignItems: 'center' },
  statNumber: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
  },
  barContainer: {
    flex: 1,
    width: '60%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderRadius: 4,
    minHeight: 4,
  },
  chartDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 4,
  },
  chartRate: {
    fontSize: fontSize.xs,
    color: colors.text,
    fontWeight: '600',
  },
  chartRatePerfect: {
    color: colors.accent,
  },

  // Badges
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  badge: {
    alignItems: 'center',
    width: 80,
    paddingVertical: spacing.sm,
    backgroundColor: colors.yellowBg,
    borderRadius: 10,
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.yellowLight,
  },
  badgeLocked: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  badgeIcon: { fontSize: 24 },
  badgeIconLocked: { opacity: 0.25 },
  badgeTitle: {
    fontSize: fontSize.xs,
    color: colors.text,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  badgeTitleLocked: {
    color: colors.disabled,
  },
  badgeCheck: {
    position: 'absolute',
    top: 2,
    right: 6,
    fontSize: 10,
    color: colors.checkGreen,
    fontWeight: 'bold',
  },

  trendRow: {
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  trendLabel: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  trendValues: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trendValue: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    width: 32,
    textAlign: 'center',
  },
  trendAvg: {
    fontSize: fontSize.sm,
    color: colors.primary,
    marginTop: 4,
    textAlign: 'right',
  },
  diaryRow: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'flex-start',
  },
  diaryDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
    width: 44,
    marginRight: spacing.sm,
    paddingTop: 2,
  },
  diaryNote: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
    lineHeight: 24,
  },
  diaryEmpty: {
    fontSize: fontSize.md,
    color: colors.disabled,
    flex: 1,
  },
  reflectionInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: fontSize.md,
    minHeight: 80,
    backgroundColor: colors.white,
    color: colors.text,
    textAlignVertical: 'top',
  },
});
