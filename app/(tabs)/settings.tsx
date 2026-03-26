import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
  Platform,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { Card } from '../../src/components/Card';
import { scheduleReminder, cancelAllReminders } from '../../src/utils/notifications';
import { DISCLAIMER, createDefaultSafetyFlags } from '../../src/engine/safetyGate';
import { activityLevelLabels, dietTendencyLabels } from '../../src/data/proteinConfig';
import { colors, fontSize, spacing } from '../../src/constants/theme';
import {
  AuthUser,
  getStoredUser,
  clearUser,
  signInWithApple,
  isAppleAuthAvailable,
  useGoogleAuth,
  storeUser,
} from '../../src/utils/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const router = useRouter();
  const {
    profile,
    settings,
    setNotifications,
    isSafetyBlocked,
  } = useAppStore();

  const [hour, setHour] = useState(String(settings.notificationHour));
  const [minute, setMinute] = useState(String(settings.notificationMinute));
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);

  const { request: googleRequest, response: googleResponse, promptAsync: googlePromptAsync } = useGoogleAuth();

  useEffect(() => {
    getStoredUser().then(setAuthUser);
  }, []);

  // Handle Google auth response
  useEffect(() => {
    if (googleResponse?.type === 'success') {
      const { authentication } = googleResponse;
      if (authentication?.accessToken) {
        // Fetch user info from Google
        fetch('https://www.googleapis.com/userinfo/v2/me', {
          headers: { Authorization: `Bearer ${authentication.accessToken}` },
        })
          .then((res) => res.json())
          .then((data) => {
            const user: AuthUser = {
              provider: 'google',
              id: data.id,
              email: data.email,
              name: data.name,
            };
            storeUser(user);
            setAuthUser(user);
            Alert.alert('ログイン成功', `${user.name || user.email} でログインしました`);
          })
          .catch(() => {
            Alert.alert('エラー', 'Googleログインに失敗しました');
          });
      }
    }
  }, [googleResponse]);

  const handleAppleLogin = async () => {
    try {
      const user = await signInWithApple();
      if (user) {
        setAuthUser(user);
        Alert.alert('ログイン成功', `${user.name || 'Apple ID'} でログインしました`);
      }
    } catch {
      Alert.alert('エラー', 'Appleログインに失敗しました');
    }
  };

  const handleLogout = async () => {
    await clearUser();
    setAuthUser(null);
    Alert.alert('ログアウトしました');
  };

  const handleNotificationToggle = async (enabled: boolean) => {
    if (enabled) {
      const h = parseInt(hour) || 8;
      const m = parseInt(minute) || 0;
      await scheduleReminder(h, m);
      setNotifications(true, h, m);
    } else {
      await cancelAllReminders();
      setNotifications(false);
    }
  };

  const handleUpdateTime = async () => {
    const h = parseInt(hour) || 8;
    const m = parseInt(minute) || 0;
    if (settings.notificationsEnabled) {
      await scheduleReminder(h, m);
    }
    setNotifications(settings.notificationsEnabled, h, m);
    Alert.alert('更新しました', `通知時刻: ${h}:${String(m).padStart(2, '0')}`);
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'オンボーディングをやり直す',
      'プロフィールと安全設定をリセットしますか？記録データは保持されます。',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: 'やり直す',
          style: 'destructive',
          onPress: async () => {
            // AsyncStorageから関連データを削除
            await AsyncStorage.removeItem('@pmh_onboarded');
            await AsyncStorage.removeItem('@pmh_profile');
            await AsyncStorage.removeItem('@pmh_safety_flags');
            // Zustandストアの状態をリセット
            useAppStore.setState({
              isOnboarded: false,
              profile: null,
              proteinPlan: null,
              supplementSuggestions: [],
              safetyFlags: createDefaultSafetyFlags(),
              isSafetyBlocked: false,
            });
            // 画面遷移
            setTimeout(() => {
              router.replace('/onboarding');
            }, 100);
          },
        },
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const stores = await AsyncStorage.multiGet(keys);
      const data: Record<string, any> = {};
      stores.forEach(([k, v]) => {
        if (v) data[k] = JSON.parse(v);
      });
      const json = JSON.stringify(data, null, 2);
      Alert.alert(
        'データエクスポート',
        `${json.substring(0, 500)}...\n\n（将来的にはファイル共有機能を実装予定）`
      );
    } catch {
      Alert.alert('エラー', 'データのエクスポートに失敗しました');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Account / Auth */}
      <Card title="アカウント">
        {authUser ? (
          <View>
            <View style={styles.authInfo}>
              <Text style={styles.authProvider}>
                {authUser.provider === 'google' ? 'Google' : 'Apple'} でログイン中
              </Text>
              {authUser.name && <Text style={styles.authName}>{authUser.name}</Text>}
              {authUser.email && <Text style={styles.authEmail}>{authUser.email}</Text>}
            </View>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.logoutBtnText}>ログアウト</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.authButtons}>
            <TouchableOpacity
              style={styles.googleBtn}
              onPress={() => googlePromptAsync()}
              disabled={!googleRequest}
            >
              <Text style={styles.googleBtnText}>G  Googleでログイン</Text>
            </TouchableOpacity>

            {(Platform.OS === 'ios' || Platform.OS === 'web') && (
              <TouchableOpacity style={styles.appleBtn} onPress={handleAppleLogin}>
                <Text style={styles.appleBtnText}>  Appleでログイン</Text>
              </TouchableOpacity>
            )}

            <Text style={styles.authNote}>
              ログインすると将来的にデータのバックアップ・復元が可能になります
            </Text>
          </View>
        )}
      </Card>

      {/* Current Profile Summary */}
      {profile && (
        <Card title="現在のプロフィール">
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>年齢</Text>
            <Text style={styles.profileValue}>{profile.age}歳</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>体重</Text>
            <Text style={styles.profileValue}>{profile.weightKg}kg</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>活動量</Text>
            <Text style={styles.profileValue}>
              {activityLevelLabels[profile.activityLevel]}
            </Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>食事傾向</Text>
            <Text style={styles.profileValue}>
              {dietTendencyLabels[profile.dietTendency]}
            </Text>
          </View>
          {isSafetyBlocked && (
            <Text style={styles.safetyNote}>⚠ 安全ガードが有効（数値提案停止中）</Text>
          )}
        </Card>
      )}

      {/* Notifications */}
      <Card title="通知設定">
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>リマインダー通知</Text>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={handleNotificationToggle}
            trackColor={{ true: colors.primaryLight, false: colors.border }}
          />
        </View>

        <View style={styles.timeRow}>
          <Text style={styles.settingLabel}>通知時刻</Text>
          <View style={styles.timeInputs}>
            <TextInput
              style={styles.timeInput}
              keyboardType="numeric"
              value={hour}
              onChangeText={setHour}
              maxLength={2}
            />
            <Text style={styles.timeSep}>:</Text>
            <TextInput
              style={styles.timeInput}
              keyboardType="numeric"
              value={minute}
              onChangeText={setMinute}
              maxLength={2}
            />
            <TouchableOpacity style={styles.timeUpdateBtn} onPress={handleUpdateTime}>
              <Text style={styles.timeUpdateText}>更新</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>

      {/* Actions */}
      <Card title="アクション">
        <TouchableOpacity style={styles.actionBtn} onPress={handleResetOnboarding}>
          <Text style={styles.actionBtnText}>プロフィール・安全設定をやり直す</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { marginTop: spacing.sm }]}
          onPress={handleExportData}
        >
          <Text style={styles.actionBtnText}>データをエクスポート</Text>
        </TouchableOpacity>
      </Card>

      {/* About */}
      <Card title="このアプリについて">
        <Text style={styles.aboutText}>{DISCLAIMER}</Text>
        <Text style={styles.version}>【メガビタミン】藤川メソッド習慣化{'\n'}〜不調は自分で治す〜 v1.0.0</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 40 },

  // Auth
  authInfo: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  authProvider: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  authName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
  authEmail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  authButtons: {
    gap: spacing.sm,
  },
  googleBtn: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm + 4,
    borderRadius: 10,
    alignItems: 'center',
  },
  googleBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  appleBtn: {
    backgroundColor: '#000',
    paddingVertical: spacing.sm + 4,
    borderRadius: 10,
    alignItems: 'center',
  },
  appleBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.white,
  },
  authNote: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  logoutBtn: {
    borderWidth: 1,
    borderColor: colors.danger,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  logoutBtnText: {
    fontSize: fontSize.md,
    color: colors.danger,
    fontWeight: '600',
  },

  // Profile
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileLabel: { fontSize: fontSize.md, color: colors.textSecondary },
  profileValue: { fontSize: fontSize.md, color: colors.text, fontWeight: '600' },
  safetyNote: {
    fontSize: fontSize.sm,
    color: colors.danger,
    marginTop: spacing.sm,
  },

  // Settings
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  settingLabel: { fontSize: fontSize.md, color: colors.text },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  timeInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeInput: {
    width: 48,
    height: 40,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: fontSize.lg,
    backgroundColor: colors.white,
    color: colors.text,
  },
  timeSep: { fontSize: fontSize.lg, color: colors.text, marginHorizontal: 2 },
  timeUpdateBtn: {
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    marginLeft: spacing.sm,
  },
  timeUpdateText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: fontSize.sm,
  },

  // Actions
  actionBtn: {
    backgroundColor: colors.background,
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionBtnText: {
    fontSize: fontSize.md,
    color: colors.primary,
    textAlign: 'center',
  },

  // About
  aboutText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  version: {
    fontSize: fontSize.sm,
    color: colors.disabled,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
