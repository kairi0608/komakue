import type { QuestCategory } from "@/types/quest";

export interface AdminThemeMetric {
  category: QuestCategory;
  change: number;
  direction: "up" | "down";
}

export const adminSummary = {
  monthlyQuests: 47,
  clear: 31,
  activeParticipants: 186,
  clearRate: 66,
  insight: "部署横断型の活動で、役割認識に関連するQUESTが増加しています。オンボーディング施策と合わせて確認すると、改善の優先順位を決めやすくなります。",
  risingThemes: [
    { category: "communication", change: 38, direction: "up" },
    { category: "role", change: 21, direction: "up" },
    { category: "environment", change: 17, direction: "up" },
  ] satisfies AdminThemeMetric[],
  improvingThemes: [{ category: "meeting", change: 24, direction: "down" }] satisfies AdminThemeMetric[],
  weeklyClear: [12, 18, 22, 31, 39, 47, 58, 66],
};
