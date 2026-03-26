import { DailyChecklist } from '../types';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (stats: AchievementStats) => boolean;
}

export interface AchievementStats {
  totalDays: number;
  currentStreak: number;
  maxStreak: number;
  totalProteinDone: number;
  totalSlotsCompleted: number;
  perfectDays: number; // 100% completion
  diaryDays: number;
}

export const achievements: Achievement[] = [
  {
    id: 'first_check',
    title: 'はじめの一歩',
    description: '初めてのチェックインを完了',
    icon: '🌱',
    condition: (s) => s.totalDays >= 1,
  },
  {
    id: 'streak_3',
    title: '3日連続',
    description: '3日連続でチェックイン',
    icon: '🔥',
    condition: (s) => s.maxStreak >= 3,
  },
  {
    id: 'streak_7',
    title: '1週間達成',
    description: '7日連続でチェックイン',
    icon: '⭐',
    condition: (s) => s.maxStreak >= 7,
  },
  {
    id: 'streak_14',
    title: '2週間の習慣',
    description: '14日連続でチェックイン',
    icon: '🏆',
    condition: (s) => s.maxStreak >= 14,
  },
  {
    id: 'streak_30',
    title: '1ヶ月マスター',
    description: '30日連続でチェックイン',
    icon: '👑',
    condition: (s) => s.maxStreak >= 30,
  },
  {
    id: 'protein_10',
    title: 'プロテイン習慣',
    description: 'プロテインを10回飲んだ',
    icon: '💪',
    condition: (s) => s.totalProteinDone >= 10,
  },
  {
    id: 'protein_30',
    title: 'プロテインマスター',
    description: 'プロテインを30回飲んだ',
    icon: '🥛',
    condition: (s) => s.totalProteinDone >= 30,
  },
  {
    id: 'perfect_1',
    title: 'パーフェクトデイ',
    description: '1日を100%で完了',
    icon: '✨',
    condition: (s) => s.perfectDays >= 1,
  },
  {
    id: 'perfect_7',
    title: 'パーフェクトウィーク',
    description: '7日間パーフェクトを達成',
    icon: '🌟',
    condition: (s) => s.perfectDays >= 7,
  },
  {
    id: 'diary_7',
    title: '日記の習慣',
    description: '7回ひとこと日記を書いた',
    icon: '📝',
    condition: (s) => s.diaryDays >= 7,
  },
  {
    id: 'total_30',
    title: '30日の記録',
    description: '累計30日間の記録を達成',
    icon: '📊',
    condition: (s) => s.totalDays >= 30,
  },
];

export function calculateStats(logs: Record<string, DailyChecklist>): AchievementStats {
  const dates = Object.keys(logs).sort();
  let totalDays = 0;
  let totalProteinDone = 0;
  let totalSlotsCompleted = 0;
  let perfectDays = 0;
  let diaryDays = 0;

  for (const date of dates) {
    const log = logs[date];
    const slotsCount = Object.values(log.slots).filter(Boolean).length;
    const proteinCount = log.proteinDone ? 1 : 0;
    if (slotsCount + proteinCount > 0) {
      totalDays++;
    }
    totalProteinDone += proteinCount;
    totalSlotsCompleted += slotsCount;
    if (slotsCount === 4 && log.proteinDone) {
      perfectDays++;
    }
    if (log.note && log.note.trim().length > 0) {
      diaryDays++;
    }
  }

  // Calculate streaks
  let currentStreak = 0;
  let maxStreak = 0;
  let tempStreak = 0;

  // Sort dates and check consecutive days
  const sortedDates = dates.sort();
  for (let i = 0; i < sortedDates.length; i++) {
    const log = logs[sortedDates[i]];
    const slotsCount = Object.values(log.slots).filter(Boolean).length;
    const hasActivity = slotsCount + (log.proteinDone ? 1 : 0) > 0;

    if (hasActivity) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const prev = new Date(sortedDates[i - 1]);
        const curr = new Date(sortedDates[i]);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
        if (diffDays === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
        }
      }
      maxStreak = Math.max(maxStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }

  // Current streak: count from today backwards
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  currentStreak = 0;
  for (let d = new Date(today); ; d.setDate(d.getDate() - 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const log = logs[dateStr];
    if (!log) break;
    const slotsCount = Object.values(log.slots).filter(Boolean).length;
    if (slotsCount + (log.proteinDone ? 1 : 0) > 0) {
      currentStreak++;
    } else {
      break;
    }
  }
  maxStreak = Math.max(maxStreak, currentStreak);

  return {
    totalDays,
    currentStreak,
    maxStreak,
    totalProteinDone,
    totalSlotsCompleted,
    perfectDays,
    diaryDays,
  };
}

export function getUnlockedAchievements(stats: AchievementStats): Achievement[] {
  return achievements.filter((a) => a.condition(stats));
}

export function getNextAchievements(stats: AchievementStats): Achievement[] {
  return achievements.filter((a) => !a.condition(stats)).slice(0, 3);
}

/** ストリークに応じた励ましメッセージ */
export function getStreakMessage(streak: number): string {
  if (streak === 0) return 'さあ、今日から始めましょう！';
  if (streak === 1) return 'いいスタートです！明日も続けましょう';
  if (streak <= 3) return `${streak}日連続！いい調子です`;
  if (streak <= 7) return `${streak}日連続！素晴らしい！`;
  if (streak <= 14) return `${streak}日連続！習慣が定着してきました`;
  if (streak <= 30) return `${streak}日連続！驚異的な継続力です！`;
  return `${streak}日連続！もはやプロフェッショナル！`;
}

/** レベル計算 */
export function getLevel(totalDays: number): { level: number; title: string; progress: number } {
  const levels = [
    { threshold: 0, title: 'ビギナー' },
    { threshold: 3, title: 'ルーキー' },
    { threshold: 7, title: 'レギュラー' },
    { threshold: 14, title: 'チャレンジャー' },
    { threshold: 30, title: 'ベテラン' },
    { threshold: 60, title: 'エキスパート' },
    { threshold: 90, title: 'マスター' },
    { threshold: 180, title: 'レジェンド' },
  ];

  let current = levels[0];
  let next = levels[1];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (totalDays >= levels[i].threshold) {
      current = levels[i];
      next = levels[i + 1] || levels[i];
      break;
    }
  }

  const levelIndex = levels.indexOf(current);
  const progress =
    current === next
      ? 100
      : Math.round(
          ((totalDays - current.threshold) / (next.threshold - current.threshold)) * 100
        );

  return { level: levelIndex + 1, title: current.title, progress: Math.min(progress, 100) };
}
