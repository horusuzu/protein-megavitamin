import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAppStore } from '../src/store/useAppStore';
import { colors } from '../src/constants/theme';

export default function RootLayout() {
  const loadAll = useAppStore((s) => s.loadAll);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadAll().then(() => setReady(true));
  }, []);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.primaryBg },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ title: 'はじめに', headerBackVisible: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="plan-detail" options={{ title: 'プラン詳細' }} />
        <Stack.Screen name="daily-check" options={{ title: '今日のチェック' }} />
        <Stack.Screen name="my-goals" options={{ title: '理想の未来の自分' }} />
        <Stack.Screen name="symptom-search" options={{ title: '症状・病名で検索' }} />
      </Stack>
    </>
  );
}
