import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppStore } from '../src/store/useAppStore';
import { Card } from '../src/components/Card';
import { goalTemplates } from '../src/data/goalTemplates';
import { improvementStories } from '../src/data/blogProtocols';
import { symptomLabelMap } from '../src/data/symptomConfig';
import { colors, fontSize, spacing } from '../src/constants/theme';
import { SymptomTag } from '../src/types';
import { saveData, loadData } from '../src/utils/storage';

interface UserGoals {
  idealSelf: string;
  symptomGoals: Record<string, string>;
  updatedAt: string;
}

const GOALS_KEY = '@pmh_user_goals';

export default function MyGoalsScreen() {
  const { profile } = useAppStore();
  const symptoms = profile?.symptoms || [];

  const [idealSelf, setIdealSelf] = useState('');
  const [symptomGoals, setSymptomGoals] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadData<UserGoals>(GOALS_KEY).then((data) => {
      if (data) {
        setIdealSelf(data.idealSelf);
        setSymptomGoals(data.symptomGoals);
      }
    });
  }, []);

  const handleSave = async () => {
    const goals: UserGoals = {
      idealSelf,
      symptomGoals,
      updatedAt: new Date().toISOString(),
    };
    await saveData(GOALS_KEY, goals);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSymptomGoal = (symptom: string, text: string) => {
    setSymptomGoals((prev) => ({ ...prev, [symptom]: text }));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>理想の未来の自分</Text>
      <Text style={styles.pageDesc}>
        栄養療法を続けた先にある「なりたい自分」をイメージしましょう。{'\n'}
        目標を明確にすると、習慣化のモチベーションが大きく変わります。
      </Text>

      {/* Overall ideal self */}
      <Card title="なりたい自分を書いてみよう">
        <Text style={styles.hint}>
          3ヶ月後、半年後にどんな自分になっていたいですか？
        </Text>
        <TextInput
          style={styles.idealInput}
          multiline
          placeholder="例: 朝スッキリ起きて、仕事に集中でき、家族と穏やかに過ごせる自分になりたい"
          placeholderTextColor={colors.disabled}
          value={idealSelf}
          onChangeText={setIdealSelf}
        />
      </Card>

      {/* Symptom-specific goals */}
      {symptoms.length > 0 && (
        <Card title="症状ごとの目標">
          {symptoms.map((symptom) => {
            const template = goalTemplates.find((t) => t.symptom === symptom);
            return (
              <View key={symptom} style={styles.symptomGoalCard}>
                <Text style={styles.symptomName}>
                  {symptomLabelMap[symptom as SymptomTag]}
                </Text>

                {template && (
                  <View style={styles.templateBox}>
                    <View style={styles.templateRow}>
                      <Text style={styles.templateLabel}>今の悩み</Text>
                      <Text style={styles.templateText}>{template.currentPain}</Text>
                    </View>
                    <View style={styles.arrowRow}>
                      <Text style={styles.arrow}>↓</Text>
                    </View>
                    <View style={styles.templateRow}>
                      <Text style={[styles.templateLabel, { color: colors.primary }]}>
                        理想の姿
                      </Text>
                      <Text style={[styles.templateText, { color: colors.primary }]}>
                        {template.idealFuture}
                      </Text>
                    </View>
                    <View style={styles.timeframeBox}>
                      <Text style={styles.timeframeText}>
                        {template.estimatedTimeframe}
                      </Text>
                    </View>
                    <Text style={styles.encouragement}>{template.encouragement}</Text>
                  </View>
                )}

                <TextInput
                  style={styles.goalInput}
                  placeholder="あなた自身の目標を書いてみましょう..."
                  placeholderTextColor={colors.disabled}
                  value={symptomGoals[symptom] || ''}
                  onChangeText={(text) => updateSymptomGoal(symptom, text)}
                  multiline
                />
              </View>
            );
          })}
        </Card>
      )}

      {/* Improvement Stories */}
      <Card title="改善事例（ブログより）">
        <Text style={styles.storiesDesc}>
          栄養療法で実際に改善が報告された事例です。{'\n'}
          ※ 個人差があります。全員に同じ効果を保証するものではありません。
        </Text>

        {improvementStories.map((story) => (
          <View key={story.id} style={styles.storyCard}>
            <Text style={styles.storyCondition}>{story.condition}</Text>

            <View style={styles.storyBeforeAfter}>
              <View style={styles.storyBefore}>
                <Text style={styles.storyLabel}>Before</Text>
                <Text style={styles.storyBeforeText}>{story.beforeState}</Text>
              </View>
              <Text style={styles.storyArrow}>→</Text>
              <View style={styles.storyAfter}>
                <Text style={[styles.storyLabel, { color: colors.primary }]}>After</Text>
                <Text style={styles.storyAfterText}>{story.afterState}</Text>
              </View>
            </View>

            <View style={styles.storyMeta}>
              <Text style={styles.storyTimeframe}>{story.timeframe}</Text>
              <Text style={styles.storyNutrients}>
                {story.keyNutrients.join('・')}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Key insight from blog */}
      <Card title="藤川メソッドの核心">
        <View style={styles.insightBox}>
          <Text style={styles.insightText}>
            「プロテイン×2＋ナイアシンアミド×6を3ヶ月継続すれば、{'\n'}
            70〜80%の方のメンタル不調は改善する」
          </Text>
          <Text style={styles.insightSource}>― ブログ記事より</Text>
        </View>

        <View style={styles.insightBox}>
          <Text style={styles.insightText}>
            「フェリチンが150を超えると{'\n'}人生史上最高に元気になる」
          </Text>
          <Text style={styles.insightSource}>― ブログ記事より</Text>
        </View>

        <View style={styles.insightBox}>
          <Text style={styles.insightText}>
            「過食の特効薬はプロテイン。{'\n'}プロテイン×2で短期間でピタッと止まる」
          </Text>
          <Text style={styles.insightSource}>― 過食症の女性 症例報告より</Text>
        </View>

        <Text style={styles.insightDisclaimer}>
          ※ これらはブログでの個別の症例報告です。効果には個人差があり、
          医療行為の代替ではありません。実践する場合は医師にご相談ください。
        </Text>
      </Card>

      {/* Save button */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>
          {saved ? '保存しました！' : '目標を保存する'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 60 },

  pageTitle: {
    fontSize: fontSize.title,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  pageDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },

  hint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  idealInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: fontSize.lg,
    minHeight: 120,
    backgroundColor: colors.white,
    color: colors.text,
    textAlignVertical: 'top',
    lineHeight: 26,
  },

  // Symptom goals
  symptomGoalCard: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  symptomName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  templateBox: {
    backgroundColor: colors.primaryBg,
    borderRadius: 10,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  templateRow: {
    marginBottom: spacing.xs,
  },
  templateLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 2,
  },
  templateText: {
    fontSize: fontSize.sm,
    color: colors.text,
    lineHeight: 20,
  },
  arrowRow: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  arrow: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: 'bold',
  },
  timeframeBox: {
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  timeframeText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
  },
  encouragement: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  goalInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: fontSize.md,
    minHeight: 60,
    backgroundColor: colors.white,
    color: colors.text,
    textAlignVertical: 'top',
  },

  // Stories
  storiesDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  storyCard: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  storyCondition: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  storyBeforeAfter: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  storyBefore: { flex: 1 },
  storyAfter: { flex: 1 },
  storyArrow: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: 'bold',
    marginHorizontal: spacing.sm,
    marginTop: spacing.md,
  },
  storyLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.danger,
    marginBottom: 2,
  },
  storyBeforeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  storyAfterText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    lineHeight: 18,
    fontWeight: '600',
  },
  storyMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  storyTimeframe: {
    fontSize: fontSize.xs,
    color: colors.accent,
    fontWeight: '600',
  },
  storyNutrients: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },

  // Insights
  insightBox: {
    backgroundColor: colors.primaryBg,
    borderRadius: 10,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  insightText: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
    lineHeight: 24,
  },
  insightSource: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontStyle: 'italic',
  },
  insightDisclaimer: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 18,
  },

  // Save
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 4,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  saveBtnText: {
    color: colors.white,
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
});
