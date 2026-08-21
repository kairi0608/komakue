import type { QuestCategory, QuestDifficulty } from "@/types/quest";

export type StructuralIssueKind =
  | "onboarding-clarity"
  | "last-minute-workload"
  | "workload-balance"
  | "information-flow"
  | "meeting-followthrough"
  | "tool-friction"
  | "work-environment"
  | "role-clarity"
  | "participation-culture"
  | "general-coordination";

export interface StructuralIssue {
  kind: StructuralIssueKind;
  summary: string;
  category: QuestCategory;
  estimatedDifficulty: QuestDifficulty;
  signalCount: number;
}

const issueRules: Array<{
  kind: StructuralIssueKind;
  terms: string[];
  summary: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
}> = [
  { kind: "last-minute-workload", terms: ["締切", "直前", "残業", "資料", "修正"], summary: "締切直前の作業が偏りやすい運用構造", category: "workflow", difficulty: 3 },
  { kind: "onboarding-clarity", terms: ["新人", "新しく", "参加", "何をすれば", "研修"], summary: "新規参加者が次の役割を把握しにくい受け入れ構造", category: "onboarding", difficulty: 3 },
  { kind: "workload-balance", terms: ["一人", "一部", "集中", "偏", "負担", "毎回"], summary: "見えにくい作業が一部へ集中しやすい分担構造", category: "role", difficulty: 4 },
  { kind: "meeting-followthrough", terms: ["会議", "決ま", "議事", "アクション"], summary: "会議の決定が次の行動へ接続しにくい運用構造", category: "meeting", difficulty: 2 },
  { kind: "information-flow", terms: ["共有", "連絡", "伝わ", "情報", "引き継ぎ"], summary: "必要な背景や情報が適切なタイミングで届きにくい連携構造", category: "communication", difficulty: 3 },
  { kind: "tool-friction", terms: ["ツール", "システム", "操作", "使い方"], summary: "共通ツールの使い方が属人化しやすい支援構造", category: "tools", difficulty: 2 },
  { kind: "work-environment", terms: ["環境", "集中", "騒音", "席", "暑", "寒"], summary: "異なる働き方に環境が対応しにくい状態", category: "environment", difficulty: 3 },
  { kind: "role-clarity", terms: ["役割", "担当", "責任", "分担"], summary: "役割と期待がメンバー間で共有されにくい構造", category: "role", difficulty: 3 },
  { kind: "participation-culture", terms: ["言いづら", "発言", "意見", "アイデア"], summary: "立場や発言量によって改善提案が見えにくくなる構造", category: "culture", difficulty: 4 },
];

export function extractStructuralIssue(sanitizedText: string): StructuralIssue {
  const ranked = issueRules
    .map((rule) => ({ rule, hits: rule.terms.filter((term) => sanitizedText.includes(term)).length }))
    .sort((a, b) => b.hits - a.hits);
  const match = ranked[0];

  if (!match || match.hits === 0) {
    return { kind: "general-coordination", summary: "日常の連携で改善余地が見えにくい運用構造", category: "other", estimatedDifficulty: 2, signalCount: 1 };
  }

  return {
    kind: match.rule.kind,
    summary: match.rule.summary,
    category: match.rule.category,
    estimatedDifficulty: match.rule.difficulty,
    signalCount: match.hits,
  };
}
