import type { QuestCategory, QuestDifficulty, QuestStatus } from "@/types/quest";

export const categoryMeta: Record<QuestCategory, { label: string; shortLabel: string }> = {
  communication: { label: "情報共有", shortLabel: "COMMUNICATION" },
  role: { label: "役割分担", shortLabel: "ROLE" },
  workflow: { label: "業務フロー", shortLabel: "WORKFLOW" },
  environment: { label: "職場環境", shortLabel: "ENVIRONMENT" },
  onboarding: { label: "オンボーディング", shortLabel: "ONBOARDING" },
  meeting: { label: "会議運営", shortLabel: "MEETING" },
  culture: { label: "組織文化", shortLabel: "CULTURE" },
  tools: { label: "ツール", shortLabel: "TOOLS" },
  other: { label: "その他", shortLabel: "OTHER" },
};

export const statusMeta: Record<QuestStatus, { label: string; description: string }> = {
  OPEN: { label: "OPEN", description: "改善の糸口を探している" },
  ACTIVE: { label: "ACTIVE", description: "メンバーが改善に取り組んでいる" },
  VERIFYING: { label: "VERIFYING", description: "改善策の効果を確かめている" },
  CLEAR: { label: "CLEAR", description: "改善が確認された" },
};

export const difficultyMeta: Record<QuestDifficulty, string> = {
  1: "その場で改善可能",
  2: "数人の協力が必要",
  3: "チーム単位の改善",
  4: "制度・運営変更が必要",
  5: "組織全体レベル",
};
