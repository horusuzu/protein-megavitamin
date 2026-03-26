import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../constants/theme';

interface Props {
  label: string;
  value: number;
  onChange: (score: number) => void;
}

export function SymptomScoreInput({ label, value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.scores}>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.scoreBtn, value === n && styles.active]}
            onPress={() => onChange(n)}
          >
            <Text style={[styles.scoreText, value === n && styles.activeText]}>
              {n}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.scaleRow}>
        <Text style={styles.scaleLabel}>良い</Text>
        <Text style={styles.scaleLabel}>悪い</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.md,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  scores: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  scoreBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  scoreText: {
    fontSize: fontSize.lg,
    color: colors.text,
    fontWeight: 'bold',
  },
  activeText: {
    color: colors.white,
  },
  scaleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginTop: 2,
    width: 44 * 5 + 8 * 4, // match the buttons width
  },
  scaleLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});
