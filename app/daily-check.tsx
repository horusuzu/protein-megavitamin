import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { useAppStore } from '../src/store/useAppStore';
import { CheckItem } from '../src/components/CheckItem';
import { SymptomScoreInput } from '../src/components/SymptomScoreInput';
import { Card } from '../src/components/Card';
import { SafetyBanner } from '../src/components/SafetyBanner';
import { getActiveWarnings } from '../src/engine/safetyGate';
import { getTodayString } from '../src/utils/dateUtils';
import { symptomLabelMap } from '../src/data/symptomConfig';
import { colors, fontSize, spacing } from '../src/constants/theme';
import { AdBanner } from '../src/components/AdBanner';
import { TimeSlot } from '../src/types';

const timeSlotLabels: Record<TimeSlot, string> = {
  morning: '朝',
  noon: '昼',
  evening: '夜',
  bedtime: '就寝前',
};

export default function DailyCheckScreen() {
  const {
    profile,
    safetyFlags,
    isSafetyBlocked,
    dailyLogs,
    toggleSlot,
    toggleProteinDone,
    toggleAlcoholAbstained,
    toggleTobaccoAbstained,
    setSymptomScore,
    setDailyNote,
  } = useAppStore();

  const warnings = getActiveWarnings(safetyFlags);
  const today = getTodayString();
  const log = dailyLogs[today] || {
    date: today,
    proteinDone: false,
    slots: { morning: false, noon: false, evening: false, bedtime: false },
    symptomScores: {},
  };

  const showAlcohol = profile?.drinksAlcohol ?? false;
  const showTobacco = profile?.smokesTobacco ?? false;
  const habitCount = (showAlcohol ? 1 : 0) + (showTobacco ? 1 : 0);

  const totalChecks = 5 + habitCount; // 4 slots + protein + (alcohol?) + (tobacco?)
  const doneChecks =
    Object.values(log.slots).filter(Boolean).length +
    (log.proteinDone ? 1 : 0) +
    (showAlcohol && log.alcoholAbstained ? 1 : 0) +
    (showTobacco && log.tobaccoAbstained ? 1 : 0);
  const completionRate = Math.round((doneChecks / totalChecks) * 100);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {isSafetyBlocked && <SafetyBanner warnings={warnings} />}

      <Card title={`今日のチェック（${completionRate}%完了）`}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
        </View>
      </Card>

      <Card title="プロテイン">
        <CheckItem
          label="プロテインを飲んだ"
          checked={log.proteinDone}
          onToggle={() => toggleProteinDone(today)}
        />
      </Card>

      {(showAlcohol || showTobacco) && (
        <Card title="🚫 酒・タバコ">
          <Text style={styles.habitHint}>
            栄養吸収を妨げる大きな要因。「やめた・減らした」をチェック！
          </Text>
          {showAlcohol && (
            <CheckItem
              label="🍺 今日はお酒を飲まなかった（または減らした）"
              checked={log.alcoholAbstained ?? false}
              onToggle={() => toggleAlcoholAbstained(today)}
            />
          )}
          {showTobacco && (
            <CheckItem
              label="🚬 今日はタバコを吸わなかった（または減らした）"
              checked={log.tobaccoAbstained ?? false}
              onToggle={() => toggleTobaccoAbstained(today)}
            />
          )}
          <View style={styles.habitInfoBox}>
            <Text style={styles.habitInfoTitle}>なぜ重要？</Text>
            <Text style={styles.habitInfoText}>
              {showAlcohol ? '・アルコールはビタミンB群・Mg・亜鉛を大量消費\n' : ''}
              {showTobacco ? '・タバコ1本でビタミンC約25mgが消失\n' : ''}
              ・鉄の吸収を妨げ、フェリチンが上がりにくくなる{'\n'}
              ・せっかくのサプリの効果が半減します
            </Text>
          </View>
        </Card>
      )}

      <Card title="タイムスロット">
        {(Object.entries(timeSlotLabels) as [TimeSlot, string][]).map(([slot, label]) => (
          <CheckItem
            key={slot}
            label={`${label}のサプリを飲んだ`}
            checked={log.slots[slot]}
            onToggle={() => toggleSlot(today, slot)}
          />
        ))}
      </Card>

      {profile && profile.symptoms.length > 0 && (
        <Card title="今日の不調スコア（1=良い 5=悪い）">
          {profile.symptoms.map((symptom) => (
            <SymptomScoreInput
              key={symptom}
              label={symptomLabelMap[symptom]}
              value={log.symptomScores[symptom] || 0}
              onChange={(score) => setSymptomScore(today, symptom, score)}
            />
          ))}
        </Card>
      )}

      {/* Ad */}
      <AdBanner />

      <Card title="今日のひとこと日記">
        <Text style={styles.diaryHint}>
          体調・気分・食事・気づきなど、ひとことで記録しましょう
        </Text>
        <TextInput
          style={styles.noteInput}
          multiline
          placeholder="例: 朝から調子がいい！肉200gと卵3つ食べた"
          placeholderTextColor={colors.disabled}
          value={log.note || ''}
          onChangeText={(text) => setDailyNote(today, text)}
        />
        <View style={styles.dietTipBox}>
          <Text style={styles.dietTipTitle}>食事の目安（参考）</Text>
          <Text style={styles.dietTipText}>
            ・肉 200g/日 + 卵 3個/日 が推奨されています{'\n'}
            ・高タンパク/低糖質食が基本{'\n'}
            ・プロテインは食事で足りない分を補う位置づけ
          </Text>
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },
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
  habitHint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  habitInfoBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: spacing.sm + 4,
    marginTop: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: '#F9A825',
  },
  habitInfoTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 4,
  },
  habitInfoText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  diaryHint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: fontSize.lg,
    minHeight: 100,
    backgroundColor: colors.white,
    color: colors.text,
    textAlignVertical: 'top',
    lineHeight: 26,
  },
  dietTipBox: {
    backgroundColor: colors.primaryBg,
    borderRadius: 8,
    padding: spacing.sm + 4,
    marginTop: spacing.md,
  },
  dietTipTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  dietTipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
