import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../src/store/useAppStore';
import {
  UserProfile,
  SafetyFlags,
  Gender,
  ActivityLevel,
  DietTendency,
  SymptomTag,
} from '../src/types';
import { createDefaultSafetyFlags } from '../src/engine/safetyGate';
import { DISCLAIMER } from '../src/engine/safetyGate';
import { symptomList } from '../src/data/symptomConfig';
import { activityLevelLabels, dietTendencyLabels } from '../src/data/proteinConfig';
import { colors, fontSize, spacing } from '../src/constants/theme';

type Step = 'profile' | 'safety' | 'symptoms';

export default function OnboardingScreen() {
  const router = useRouter();
  const { setProfile, setSafetyFlags, completeOnboarding } = useAppStore();

  const [step, setStep] = useState<Step>('profile');

  // Profile
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('female');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('standard');
  const [dietTendency, setDietTendency] = useState<DietTendency>('normal');
  const [conditions, setConditions] = useState('');

  // Lifestyle
  const [drinksAlcohol, setDrinksAlcohol] = useState(false);
  const [smokesTobacco, setSmokesTobacco] = useState(false);

  // Safety
  const [flags, setFlags] = useState<SafetyFlags>(createDefaultSafetyFlags());

  // Symptoms
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomTag[]>([]);

  const toggleFlag = (key: keyof SafetyFlags) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSymptom = (tag: SymptomTag) => {
    setSelectedSymptoms((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleProfileNext = () => {
    const a = parseInt(age);
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    if (!a || !h || !w) {
      Alert.alert('入力エラー', '年齢・身長・体重を入力してください');
      return;
    }
    // auto-set under 18 flag
    if (a < 18) {
      setFlags((prev) => ({ ...prev, isUnder18: true }));
    }
    setStep('safety');
  };

  const handleSafetyNext = () => {
    setStep('symptoms');
  };

  const handleComplete = () => {
    const profile: UserProfile = {
      age: parseInt(age),
      gender,
      heightCm: parseFloat(heightCm),
      weightKg: parseFloat(weightKg),
      activityLevel,
      dietTendency,
      existingConditions: conditions
        .split(/[,、\n]/)
        .map((s) => s.trim())
        .filter(Boolean),
      symptoms: selectedSymptoms,
      drinksAlcohol,
      smokesTobacco,
    };
    setProfile(profile);
    setSafetyFlags(flags);
    completeOnboarding();
    router.replace('/(tabs)/home');
  };

  const renderProfileStep = () => (
    <>
      <Text style={styles.stepTitle}>プロフィール入力</Text>
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>

      <Text style={styles.label}>年齢</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
        placeholder="例: 35"
        placeholderTextColor={colors.disabled}
      />

      <Text style={styles.label}>性別</Text>
      <View style={styles.optionRow}>
        {([['male', '男性'], ['female', '女性'], ['other', 'その他']] as const).map(
          ([val, lbl]) => (
            <TouchableOpacity
              key={val}
              style={[styles.optionBtn, gender === val && styles.optionActive]}
              onPress={() => setGender(val)}
            >
              <Text style={[styles.optionText, gender === val && styles.optionActiveText]}>
                {lbl}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <Text style={styles.label}>身長 (cm)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={heightCm}
        onChangeText={setHeightCm}
        placeholder="例: 160"
        placeholderTextColor={colors.disabled}
      />

      <Text style={styles.label}>体重 (kg)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={weightKg}
        onChangeText={setWeightKg}
        placeholder="例: 55"
        placeholderTextColor={colors.disabled}
      />

      <Text style={styles.label}>活動量</Text>
      <View style={styles.optionCol}>
        {(Object.entries(activityLevelLabels) as [ActivityLevel, string][]).map(
          ([val, lbl]) => (
            <TouchableOpacity
              key={val}
              style={[styles.optionBtnWide, activityLevel === val && styles.optionActive]}
              onPress={() => setActivityLevel(val)}
            >
              <Text
                style={[styles.optionText, activityLevel === val && styles.optionActiveText]}
              >
                {lbl}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <Text style={styles.label}>食事でのたんぱく質摂取</Text>
      <View style={styles.optionCol}>
        {(Object.entries(dietTendencyLabels) as [DietTendency, string][]).map(
          ([val, lbl]) => (
            <TouchableOpacity
              key={val}
              style={[styles.optionBtnWide, dietTendency === val && styles.optionActive]}
              onPress={() => setDietTendency(val)}
            >
              <Text
                style={[styles.optionText, dietTendency === val && styles.optionActiveText]}
              >
                {lbl}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <Text style={styles.label}>既往歴・診断済みの病名（任意）</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        multiline
        value={conditions}
        onChangeText={setConditions}
        placeholder="例: 貧血、低フェリチン"
        placeholderTextColor={colors.disabled}
      />

      <Text style={styles.label}>生活習慣</Text>
      <Text style={styles.lifestyleHint}>
        該当する場合はチェック。毎日の記録で改善をサポートします。
      </Text>
      <TouchableOpacity
        style={[styles.lifestyleItem, drinksAlcohol && styles.lifestyleItemActive]}
        onPress={() => setDrinksAlcohol(!drinksAlcohol)}
      >
        <View style={[styles.checkBox, drinksAlcohol && styles.lifestyleCheckActive]}>
          {drinksAlcohol && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.lifestyleLabel}>🍺 飲酒する（週1回以上）</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.lifestyleItem, smokesTobacco && styles.lifestyleItemActive]}
        onPress={() => setSmokesTobacco(!smokesTobacco)}
      >
        <View style={[styles.checkBox, smokesTobacco && styles.lifestyleCheckActive]}>
          {smokesTobacco && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.lifestyleLabel}>🚬 喫煙する</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextBtn} onPress={handleProfileNext}>
        <Text style={styles.nextBtnText}>次へ</Text>
      </TouchableOpacity>
    </>
  );

  const safetyQuestions: { key: keyof SafetyFlags; label: string }[] = [
    { key: 'isUnder18', label: '18歳未満である' },
    { key: 'isPregnantOrNursing', label: '妊娠中または授乳中である' },
    { key: 'hasKidneyDisease', label: '腎疾患がある' },
    { key: 'hasLiverDisease', label: '肝疾患がある' },
    { key: 'hasIronOverload', label: '鉄過剰・ヘモクロマトーシスの既往がある' },
    { key: 'onAnticoagulants', label: '抗凝固薬（ワーファリンなど）を使用中' },
    { key: 'onCancerTreatment', label: 'がん治療中である' },
    { key: 'hasEpilepsy', label: 'てんかんの既往がある' },
    { key: 'hasSevereMentalSymptoms', label: '重い精神症状がある' },
    { key: 'hasSelfHarmRisk', label: '自傷や希死念慮がある' },
    { key: 'hasSupplementAdverseHistory', label: 'サプリや食事制限で体調が悪化した経験がある' },
    { key: 'hasDiabetes', label: '糖尿病がある（1型・2型いずれも）' },
    { key: 'hasThyroidDisease', label: '甲状腺疾患がある（バセドウ病・橋本病など）' },
    { key: 'hasHeartDisease', label: '心疾患がある（不整脈・心不全など）' },
    { key: 'onPsychiatricMeds', label: '精神科の薬を服用中（抗うつ薬・抗精神病薬など）' },
    { key: 'hasAutoimmune', label: '自己免疫疾患がある（SLE・関節リウマチなど）' },
    { key: 'hasSurgeryPlanned', label: '手術を控えている（1ヶ月以内）' },
    { key: 'hasEatingDisorder', label: '摂食障害（拒食症・過食症）がある' },
    { key: 'hasGout', label: '痛風・高尿酸血症がある' },
  ];

  const renderSafetyStep = () => (
    <>
      <Text style={styles.stepTitle}>安全確認</Text>
      <Text style={styles.stepDesc}>
        以下に該当する場合は、数値提案を制限し記録機能のみご利用いただけます。正直にお答えください。
      </Text>

      {safetyQuestions.map((q) => (
        <TouchableOpacity
          key={q.key}
          style={[styles.safetyItem, flags[q.key] && styles.safetyItemActive]}
          onPress={() => toggleFlag(q.key)}
        >
          <View style={[styles.checkBox, flags[q.key] && styles.checkBoxActive]}>
            {flags[q.key] && <Text style={styles.checkMark}>✓</Text>}
          </View>
          <Text style={styles.safetyLabel}>{q.label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.nextBtn} onPress={handleSafetyNext}>
        <Text style={styles.nextBtnText}>次へ</Text>
      </TouchableOpacity>
    </>
  );

  // 性別に応じて症状リストをフィルタ（女性系は女性のみ表示）
  const filteredSymptomList = symptomList.filter(
    (s) => s.group !== '女性' || gender === 'female'
  );

  const renderSymptomsStep = () => (
    <>
      <Text style={styles.stepTitle}>気になる不調を選んでください</Text>
      <Text style={styles.stepDesc}>
        複数選択可能です。選んだ不調に合わせてサプリ候補を提案します。
      </Text>

      {filteredSymptomList.map((s) => (
        <TouchableOpacity
          key={s.tag}
          style={[
            styles.symptomItem,
            selectedSymptoms.includes(s.tag) && styles.symptomItemActive,
          ]}
          onPress={() => toggleSymptom(s.tag)}
        >
          <Text
            style={[
              styles.symptomText,
              selectedSymptoms.includes(s.tag) && styles.symptomTextActive,
            ]}
          >
            {s.label}
          </Text>
          <Text style={styles.symptomGroup}>{s.group}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.nextBtn} onPress={handleComplete}>
        <Text style={styles.nextBtnText}>始める</Text>
      </TouchableOpacity>
    </>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Progress */}
      <View style={styles.progress}>
        {(['profile', 'safety', 'symptoms'] as Step[]).map((s, i) => (
          <View
            key={s}
            style={[
              styles.progressDot,
              step === s && styles.progressDotActive,
              (['profile', 'safety', 'symptoms'] as Step[]).indexOf(step) > i &&
                styles.progressDotDone,
            ]}
          />
        ))}
      </View>

      {step === 'profile' && renderProfileStep()}
      {step === 'safety' && renderSafetyStep()}
      {step === 'symptoms' && renderSymptomsStep()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 60,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
  },
  progressDotActive: {
    backgroundColor: colors.primary,
    width: 24,
  },
  progressDotDone: {
    backgroundColor: colors.primaryLight,
  },
  stepTitle: {
    fontSize: fontSize.title,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  stepDesc: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 24,
  },
  disclaimer: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    backgroundColor: colors.primaryBg,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: fontSize.lg,
    backgroundColor: colors.white,
    color: colors.text,
  },
  optionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  optionCol: {
    gap: spacing.sm,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  optionBtnWide: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  optionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  optionText: {
    fontSize: fontSize.md,
    color: colors.text,
  },
  optionActiveText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  lifestyleHint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  lifestyleItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  lifestyleItemActive: {
    borderColor: '#F9A825',
    backgroundColor: '#FFF8E1',
  },
  lifestyleCheckActive: {
    backgroundColor: '#F9A825',
    borderColor: '#F9A825',
  },
  lifestyleLabel: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
  },
  safetyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  safetyItemActive: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerBg,
  },
  checkBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxActive: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  checkMark: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: fontSize.md,
  },
  safetyLabel: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
  },
  symptomItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm + 6,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 10,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.border,
  },
  symptomItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
  symptomText: {
    fontSize: fontSize.lg,
    color: colors.text,
  },
  symptomTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  symptomGroup: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  nextBtnText: {
    color: colors.white,
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
});
