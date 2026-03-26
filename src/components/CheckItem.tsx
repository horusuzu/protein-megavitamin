import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors, fontSize, spacing } from '../constants/theme';

interface Props {
  label: string;
  checked: boolean;
  onToggle: () => void;
  subtitle?: string;
}

export function CheckItem({ label, checked, onToggle, subtitle }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onToggle} activeOpacity={0.7}>
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.label, checked && styles.labelChecked]}>{label}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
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
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  checked: {
    backgroundColor: colors.checkGreen,
    borderColor: colors.checkGreen,
  },
  checkmark: {
    color: colors.white,
    fontSize: fontSize.lg,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: fontSize.lg,
    color: colors.text,
  },
  labelChecked: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
