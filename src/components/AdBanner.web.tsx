import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../constants/theme';

interface Props {
  style?: object;
}

/** Web環境ではAdMob非対応のためプレースホルダー表示 */
export function AdBanner({ style }: Props) {
  return (
    <View style={[styles.placeholder, style]}>
      <Text style={styles.placeholderText}>広告スペース（実機で表示）</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: fontSize.sm,
    color: colors.disabled,
  },
});
