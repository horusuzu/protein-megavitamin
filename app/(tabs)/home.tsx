import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { SafetyBanner } from '../../src/components/SafetyBanner';
import { Card } from '../../src/components/Card';
import { getActiveWarnings } from '../../src/engine/safetyGate';
import { getTodayString } from '../../src/utils/dateUtils';
import {
  calculateStats,
  getUnlockedAchievements,
  getNextAchievements,
  getStreakMessage,
  getLevel,
} from '../../src/engine/achievementEngine';
import { colors, fontSize, spacing } from '../../src/constants/theme';
import { AdBanner } from '../../src/components/AdBanner';

const timeSlotLabels = { morning: '朝', noon: '昼', evening: '夜', bedtime: '就寝前' };

export default function HomeScreen() {
  const router = useRouter();
  const {
    profile,
    safetyFlags,
    isSafetyBlocked,
    proteinPlan,
    supplementSuggestions,
    disabledCategories,
    dailyLogs,
  } = useAppStore();

  const warnings = getActiveWarnings(safetyFlags);
  const today = getTodayString();
  const todayLog = dailyLogs[today];

  // Calculate completion
  const totalSlots = 4;
  const doneSlots = todayLog
    ? Object.values(todayLog.slots).filter(Boolean).length
    : 0;
  const proteinDone = todayLog?.proteinDone || false;
  const totalChecks = totalSlots + 1;
  const doneChecks = doneSlots + (proteinDone ? 1 : 0);
  const completionRate = totalChecks > 0 ? Math.round((doneChecks / totalChecks) * 100) : 0;

  // Achievement stats
  const stats = calculateStats(dailyLogs);
  const level = getLevel(stats.totalDays);
  const unlocked = getUnlockedAchievements(stats);
  const nextAchievements = getNextAchievements(stats);
  const streakMsg = getStreakMessage(stats.currentStreak);

  const activeSuggestions = supplementSuggestions.filter(
    (s) => !disabledCategories.includes(s.category)
  );

  const isPerfectToday = completionRate === 100;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {isSafetyBlocked && <SafetyBanner warnings={warnings} />}

      {/* Streak & Level Banner */}
      <View style={styles.streakBanner}>
        <View style={styles.streakLeft}>
          <Text style={styles.streakFire}>
            {stats.currentStreak > 0 ? '🔥' : '💤'}
          </Text>
          <View>
            <Text style={styles.streakCount}>
              {stats.currentStreak > 0
                ? `${stats.currentStreak}日連続`
                : '今日から始めよう'}
            </Text>
            <Text style={styles.streakMsg}>{streakMsg}</Text>
          </View>
        </View>
        <View style={styles.levelBadge}>
          <Text style={styles.levelNumber}>Lv.{level.level}</Text>
          <Text style={styles.levelTitle}>{level.title}</Text>
        </View>
      </View>

      {/* Today's Progress */}
      <Card title="今日の進捗">
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${completionRate}%`,
                backgroundColor: isPerfectToday ? colors.accent : colors.checkGreen,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {isPerfectToday ? '🎉 パーフェクト！' : `${completionRate}% 完了`}
        </Text>

        {/* Level progress */}
        <View style={styles.levelProgress}>
          <Text style={styles.levelProgressLabel}>
            次のレベルまで
          </Text>
          <View style={styles.levelBar}>
            <View style={[styles.levelBarFill, { width: `${level.progress}%` }]} />
          </View>
          <Text style={styles.levelProgressText}>{level.progress}%</Text>
        </View>
      </Card>

      {/* Achievements Preview */}
      {unlocked.length > 0 && (
        <Card title={`実績（${unlocked.length}/${unlocked.length + nextAchievements.length + (nextAchievements.length < 3 ? 0 : 5)}）`}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {unlocked.slice(-5).map((a) => (
              <View key={a.id} style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>{a.icon}</Text>
                <Text style={styles.achievementTitle}>{a.title}</Text>
              </View>
            ))}
          </ScrollView>

          {nextAchievements.length > 0 && (
            <View style={styles.nextSection}>
              <Text style={styles.nextLabel}>次の目標</Text>
              {nextAchievements.map((a) => (
                <View key={a.id} style={styles.nextItem}>
                  <Text style={styles.nextIcon}>{a.icon}</Text>
                  <View style={styles.nextText}>
                    <Text style={styles.nextTitle}>{a.title}</Text>
                    <Text style={styles.nextDesc}>{a.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </Card>
      )}

      {/* Protein Target */}
      {!isSafetyBlocked && proteinPlan && (
        <Card title="今日のプロテイン">
          <View style={styles.proteinRow}>
            <View style={styles.proteinItem}>
              <Text style={styles.proteinNumber}>{proteinPlan.targetProteinG}g</Text>
              <Text style={styles.proteinLabel}>目標</Text>
            </View>
            <View style={styles.proteinItem}>
              <Text style={styles.proteinNumber}>{proteinPlan.estimatedFoodProteinG}g</Text>
              <Text style={styles.proteinLabel}>食事推定</Text>
            </View>
            <View style={styles.proteinItem}>
              <Text style={styles.proteinNumber}>{proteinPlan.supplementProteinG}g</Text>
              <Text style={styles.proteinLabel}>不足分</Text>
            </View>
            <View style={styles.proteinItem}>
              <Text style={[styles.proteinNumber, { color: colors.primary }]}>
                {proteinPlan.scoopsNeeded}杯
              </Text>
              <Text style={styles.proteinLabel}>プロテイン</Text>
            </View>
          </View>
        </Card>
      )}

      {/* Supplement Suggestions */}
      {!isSafetyBlocked && activeSuggestions.length > 0 && (
        <Card title="今日のサプリ候補">
          {activeSuggestions.slice(0, 6).map((s) => (
            <View
              key={s.category}
              style={[styles.suppItem, s.requiresLabCheck && styles.suppItemWarning]}
            >
              <View style={styles.suppHeader}>
                <Text style={styles.suppLabel}>{s.label}</Text>
                {s.requiresLabCheck && (
                  <Text style={styles.labBadge}>検査値確認推奨</Text>
                )}
              </View>
              <Text style={styles.suppPurpose}>{s.purpose}</Text>
              {s.dailyDose && (
                <Text style={styles.suppDose}>量: {s.dailyDose}</Text>
              )}
              <Text style={styles.suppTiming}>
                タイミング: {s.timing.map((t) => timeSlotLabels[t]).join('・')}
              </Text>
              {s.caution && <Text style={styles.suppCaution}>{s.caution}</Text>}
            </View>
          ))}

          <TouchableOpacity
            style={styles.detailLink}
            onPress={() => router.push('/plan-detail')}
          >
            <Text style={styles.detailLinkText}>詳細を見る →</Text>
          </TouchableOpacity>
        </Card>
      )}

      {/* Today's Diary */}
      {todayLog?.note ? (
        <Card title="今日のひとこと日記">
          <Text style={styles.diaryText}>{todayLog.note}</Text>
        </Card>
      ) : (
        <Card title="今日のひとこと日記">
          <Text style={styles.diaryPlaceholder}>
            まだ書いていません。「チェックを始める」から記録しましょう
          </Text>
        </Card>
      )}

      {/* Symptom Search */}
      <TouchableOpacity
        style={styles.searchBtn}
        onPress={() => router.push('/symptom-search')}
      >
        <Text style={styles.searchBtnIcon}>🔍</Text>
        <View style={styles.goalsBtnContent}>
          <Text style={styles.searchBtnTitle}>症状・病名で検索</Text>
          <Text style={styles.goalsBtnDesc}>ブログの知識から解決策を探す</Text>
        </View>
        <Text style={styles.goalsBtnArrow}>→</Text>
      </TouchableOpacity>

      {/* Ideal Future Goals */}
      <TouchableOpacity
        style={styles.goalsBtn}
        onPress={() => router.push('/my-goals')}
      >
        <Text style={styles.goalsBtnIcon}>✨</Text>
        <View style={styles.goalsBtnContent}>
          <Text style={styles.goalsBtnTitle}>理想の未来の自分</Text>
          <Text style={styles.goalsBtnDesc}>目標を設定して、改善事例を見る</Text>
        </View>
        <Text style={styles.goalsBtnArrow}>→</Text>
      </TouchableOpacity>

      {/* Diet Tip */}
      <Card title="食事の目安（参考）">
        <Text style={styles.dietTip}>
          ・肉 200g/日 + 卵 3個/日が推奨されています{'\n'}
          ・高タンパク/低糖質食が基本{'\n'}
          ・プロテインは食事で足りない分を補う位置づけ
        </Text>
      </Card>

      {/* Cautions */}
      {!isSafetyBlocked && (
        <Card title="注意事項">
          <Text style={styles.cautionText}>
            ・サプリは食品であり、効果を保証するものではありません{'\n'}
            ・体調に異変を感じた場合はすぐに中止してください{'\n'}
            ・持病がある方は必ず医師に相談の上ご利用ください
          </Text>
        </Card>
      )}

      {/* Ad */}
      <AdBanner />

      {/* Check Button */}
      <TouchableOpacity
        style={[
          styles.checkBtn,
          isPerfectToday && styles.checkBtnPerfect,
        ]}
        onPress={() => router.push('/daily-check')}
      >
        <Text style={styles.checkBtnText}>
          {isPerfectToday ? '🎉 今日もお疲れさま！' : 'チェックを始める'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },

  // Streak banner
  streakBanner: {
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
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  streakFire: { fontSize: 32 },
  streakCount: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
  streakMsg: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  levelBadge: {
    alignItems: 'center',
    backgroundColor: colors.accentBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.accentLight,
  },
  levelNumber: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.accent,
  },
  levelTitle: {
    fontSize: fontSize.xs,
    color: colors.accent,
    fontWeight: '600',
  },

  // Progress
  progressBar: {
    height: 12,
    backgroundColor: colors.border,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.checkGreen,
    borderRadius: 6,
  },
  progressText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
    fontWeight: '600',
  },
  levelProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  levelProgressLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  levelBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  levelBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  levelProgressText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
  },

  // Achievements
  achievementBadge: {
    alignItems: 'center',
    marginRight: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.yellowBg,
    borderRadius: 10,
  },
  achievementIcon: { fontSize: 28 },
  achievementTitle: {
    fontSize: fontSize.xs,
    color: colors.text,
    fontWeight: '600',
    marginTop: 4,
  },
  nextSection: {
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  nextLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  nextItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs + 2,
  },
  nextIcon: { fontSize: 20, marginRight: spacing.sm, opacity: 0.4 },
  nextText: { flex: 1 },
  nextTitle: {
    fontSize: fontSize.sm,
    color: colors.disabled,
    fontWeight: '600',
  },
  nextDesc: {
    fontSize: fontSize.xs,
    color: colors.disabled,
  },

  // Protein
  proteinRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  proteinItem: { alignItems: 'center', flex: 1 },
  proteinNumber: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.text,
  },
  proteinLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },

  // Supplement
  suppItem: {
    padding: spacing.sm + 2,
    borderRadius: 8,
    backgroundColor: colors.background,
    marginBottom: spacing.sm,
  },
  suppItemWarning: {
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warning,
  },
  suppHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  suppPurpose: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  suppDose: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  suppTiming: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  suppCaution: {
    fontSize: fontSize.sm,
    color: colors.danger,
    marginTop: 4,
  },
  detailLink: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  detailLinkText: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: '600',
  },

  // Diary
  diaryText: {
    fontSize: fontSize.lg,
    color: colors.text,
    lineHeight: 26,
    backgroundColor: colors.primaryBg,
    padding: spacing.sm + 4,
    borderRadius: 8,
  },
  diaryPlaceholder: {
    fontSize: fontSize.md,
    color: colors.disabled,
    fontStyle: 'italic',
  },
  dietTip: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  cautionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },

  // Goals button
  goalsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.yellowBg,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.yellow,
  },
  searchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  searchBtnIcon: { fontSize: 28, marginRight: spacing.sm },
  searchBtnTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.primary,
  },
  goalsBtnIcon: { fontSize: 28, marginRight: spacing.sm },
  goalsBtnContent: { flex: 1 },
  goalsBtnTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.primary,
  },
  goalsBtnDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  goalsBtnArrow: {
    fontSize: fontSize.xl,
    color: colors.primary,
    fontWeight: 'bold',
  },

  // Check button
  checkBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 4,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  checkBtnPerfect: {
    backgroundColor: colors.accent,
  },
  checkBtnText: {
    color: colors.white,
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
});
