import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../constants/theme';
import { SAFETY_MESSAGE } from '../engine/safetyGate';

interface Props {
  warnings: string[];
}

export function SafetyBanner({ warnings }: Props) {
  if (warnings.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚠ 安全ガードが有効です</Text>
      <Text style={styles.message}>{SAFETY_MESSAGE}</Text>
      <Text style={styles.reasons}>
        該当項目: {warnings.join('、')}
      </Text>
      <Text style={styles.note}>
        数値の提案は表示されません。記録機能はご利用いただけます。
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.dangerBg,
    borderColor: colors.danger,
    borderWidth: 2,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.dangerText,
    marginBottom: spacing.xs,
  },
  message: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.danger,
    marginBottom: spacing.sm,
  },
  reasons: {
    fontSize: fontSize.md,
    color: colors.dangerText,
    marginBottom: spacing.xs,
  },
  note: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
