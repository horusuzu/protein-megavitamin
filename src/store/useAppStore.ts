import { create } from 'zustand';
import {
  UserProfile,
  SafetyFlags,
  DailyChecklist,
  ProteinPlan,
  SupplementSuggestion,
  TimeSlot,
  SymptomTag,
  ProteinProduct,
} from '../types';
import { createDefaultSafetyFlags, evaluateSafetyFlags } from '../engine/safetyGate';
import { calculateProteinPlan } from '../engine/proteinEngine';
import { generateSupplementSuggestions } from '../engine/supplementRuleEngine';
import { saveData, loadData, KEYS } from '../utils/storage';
import { getTodayString } from '../utils/dateUtils';

interface AppSettings {
  notificationsEnabled: boolean;
  notificationHour: number;
  notificationMinute: number;
}

interface DailyLogsMap {
  [date: string]: DailyChecklist;
}

interface AppState {
  // Onboarding
  isOnboarded: boolean;

  // Profile
  profile: UserProfile | null;
  safetyFlags: SafetyFlags;
  isSafetyBlocked: boolean;

  // Plans
  proteinPlan: ProteinPlan | null;
  supplementSuggestions: SupplementSuggestion[];
  disabledCategories: string[];

  // Daily
  dailyLogs: DailyLogsMap;

  // Settings
  settings: AppSettings;

  // Custom protein product
  customProteinProduct: ProteinProduct | null;

  // Actions
  setProfile: (profile: UserProfile) => void;
  setSafetyFlags: (flags: SafetyFlags) => void;
  recalculate: () => void;
  completeOnboarding: () => void;

  toggleSlot: (date: string, slot: TimeSlot) => void;
  toggleProteinDone: (date: string) => void;
  toggleAlcoholAbstained: (date: string) => void;
  toggleTobaccoAbstained: (date: string) => void;
  setSymptomScore: (date: string, symptom: SymptomTag, score: number) => void;
  setDailyNote: (date: string, note: string) => void;

  setNotifications: (enabled: boolean, hour?: number, minute?: number) => void;
  setCustomProteinProduct: (product: ProteinProduct | null) => void;
  toggleCategory: (category: string) => void;

  // Persistence
  loadAll: () => Promise<void>;
  persistAll: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  isOnboarded: false,
  profile: null,
  safetyFlags: createDefaultSafetyFlags(),
  isSafetyBlocked: false,
  proteinPlan: null,
  supplementSuggestions: [],
  disabledCategories: [],
  dailyLogs: {},
  settings: {
    notificationsEnabled: false,
    notificationHour: 8,
    notificationMinute: 0,
  },
  customProteinProduct: null,

  setProfile: (profile) => {
    set({ profile });
    get().recalculate();
    get().persistAll();
  },

  setSafetyFlags: (flags) => {
    const blocked = evaluateSafetyFlags(get().profile || ({} as UserProfile), flags);
    set({ safetyFlags: flags, isSafetyBlocked: blocked });
    get().recalculate();
    get().persistAll();
  },

  recalculate: () => {
    const { profile, safetyFlags, isSafetyBlocked, customProteinProduct } = get();
    if (!profile) return;

    const blocked = evaluateSafetyFlags(profile, safetyFlags);
    if (blocked) {
      set({
        isSafetyBlocked: true,
        proteinPlan: null,
        supplementSuggestions: [],
      });
      return;
    }

    const plan = calculateProteinPlan(profile, customProteinProduct || undefined);
    const suggestions = generateSupplementSuggestions(profile.symptoms, safetyFlags);

    set({
      isSafetyBlocked: false,
      proteinPlan: plan,
      supplementSuggestions: suggestions,
    });
  },

  completeOnboarding: () => {
    set({ isOnboarded: true });
    saveData(KEYS.ONBOARDED, true);
    get().persistAll();
  },

  toggleSlot: (date, slot) => {
    const logs = { ...get().dailyLogs };
    if (!logs[date]) {
      logs[date] = {
        date,
        proteinDone: false,
        slots: { morning: false, noon: false, evening: false, bedtime: false },
        symptomScores: {},
      };
    }
    logs[date] = {
      ...logs[date],
      slots: { ...logs[date].slots, [slot]: !logs[date].slots[slot] },
    };
    set({ dailyLogs: logs });
    get().persistAll();
  },

  toggleProteinDone: (date) => {
    const logs = { ...get().dailyLogs };
    if (!logs[date]) {
      logs[date] = {
        date,
        proteinDone: false,
        slots: { morning: false, noon: false, evening: false, bedtime: false },
        symptomScores: {},
      };
    }
    logs[date] = { ...logs[date], proteinDone: !logs[date].proteinDone };
    set({ dailyLogs: logs });
    get().persistAll();
  },

  toggleAlcoholAbstained: (date) => {
    const logs = { ...get().dailyLogs };
    if (!logs[date]) {
      logs[date] = {
        date,
        proteinDone: false,
        slots: { morning: false, noon: false, evening: false, bedtime: false },
        symptomScores: {},
      };
    }
    logs[date] = { ...logs[date], alcoholAbstained: !logs[date].alcoholAbstained };
    set({ dailyLogs: logs });
    get().persistAll();
  },

  toggleTobaccoAbstained: (date) => {
    const logs = { ...get().dailyLogs };
    if (!logs[date]) {
      logs[date] = {
        date,
        proteinDone: false,
        slots: { morning: false, noon: false, evening: false, bedtime: false },
        symptomScores: {},
      };
    }
    logs[date] = { ...logs[date], tobaccoAbstained: !logs[date].tobaccoAbstained };
    set({ dailyLogs: logs });
    get().persistAll();
  },

  setSymptomScore: (date, symptom, score) => {
    const logs = { ...get().dailyLogs };
    if (!logs[date]) {
      logs[date] = {
        date,
        proteinDone: false,
        slots: { morning: false, noon: false, evening: false, bedtime: false },
        symptomScores: {},
      };
    }
    logs[date] = {
      ...logs[date],
      symptomScores: { ...logs[date].symptomScores, [symptom]: score },
    };
    set({ dailyLogs: logs });
    get().persistAll();
  },

  setDailyNote: (date, note) => {
    const logs = { ...get().dailyLogs };
    if (logs[date]) {
      logs[date] = { ...logs[date], note };
      set({ dailyLogs: logs });
      get().persistAll();
    }
  },

  setNotifications: (enabled, hour, minute) => {
    const s = get().settings;
    set({
      settings: {
        ...s,
        notificationsEnabled: enabled,
        notificationHour: hour ?? s.notificationHour,
        notificationMinute: minute ?? s.notificationMinute,
      },
    });
    get().persistAll();
  },

  setCustomProteinProduct: (product) => {
    set({ customProteinProduct: product });
    get().recalculate();
    get().persistAll();
  },

  toggleCategory: (category) => {
    const disabled = [...get().disabledCategories];
    const idx = disabled.indexOf(category);
    if (idx >= 0) {
      disabled.splice(idx, 1);
    } else {
      disabled.push(category);
    }
    set({ disabledCategories: disabled });
    get().persistAll();
  },

  loadAll: async () => {
    const [profile, flags, logs, settings, onboarded] = await Promise.all([
      loadData<UserProfile>(KEYS.PROFILE),
      loadData<SafetyFlags>(KEYS.SAFETY_FLAGS),
      loadData<DailyLogsMap>(KEYS.DAILY_LOGS),
      loadData<AppSettings>(KEYS.SETTINGS),
      loadData<boolean>(KEYS.ONBOARDED),
    ]);

    const sf = flags || createDefaultSafetyFlags();
    const blocked = profile ? evaluateSafetyFlags(profile, sf) : false;

    set({
      profile: profile || null,
      safetyFlags: sf,
      isSafetyBlocked: blocked,
      dailyLogs: logs || {},
      settings: settings || {
        notificationsEnabled: false,
        notificationHour: 8,
        notificationMinute: 0,
      },
      isOnboarded: onboarded || false,
    });

    if (profile) {
      get().recalculate();
    }
  },

  persistAll: async () => {
    const { profile, safetyFlags, dailyLogs, settings } = get();
    await Promise.all([
      profile ? saveData(KEYS.PROFILE, profile) : Promise.resolve(),
      saveData(KEYS.SAFETY_FLAGS, safetyFlags),
      saveData(KEYS.DAILY_LOGS, dailyLogs),
      saveData(KEYS.SETTINGS, settings),
    ]);
  },
}));
