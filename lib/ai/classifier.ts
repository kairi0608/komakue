export interface ConversationClassification {
  shouldCreateQuest: boolean;
  confidence: number;
  scope: "personal" | "organizational" | "unclear";
  needsMoreContext: boolean;
  signalKinds: string[];
}

const organizationalSignals = [
  "組織", "チーム", "部署", "部活", "サークル", "ゼミ", "学校", "職場", "会社", "プロジェクト", "メンバー", "新人", "新しく", "参加", "会議", "業務", "仕事", "役割", "引き継ぎ", "資料", "当番", "担当", "研修", "情報共有", "毎回", "一部", "集中", "運用",
];
const personalOnlySignals = ["彼女", "彼氏", "恋人", "夫婦", "失恋", "デート", "家族", "親子", "友達と喧嘩", "個人的な趣味"];
const structuralSignals = ["毎回", "いつも", "仕組み", "分担", "集中", "わからない", "分からない", "共有", "流れ", "役割", "負担", "連携", "運用", "改善", "参加", "締切"];

export function classifyConversation(sanitizedText: string): ConversationClassification {
  const orgHits = organizationalSignals.filter((signal) => sanitizedText.includes(signal));
  const personalHits = personalOnlySignals.filter((signal) => sanitizedText.includes(signal));
  const structuralHits = structuralSignals.filter((signal) => sanitizedText.includes(signal));

  if (personalHits.length > 0 && orgHits.length === 0) {
    return { shouldCreateQuest: false, confidence: 0.96, scope: "personal", needsMoreContext: false, signalKinds: ["personal-only"] };
  }

  if (orgHits.length === 0) {
    return { shouldCreateQuest: false, confidence: 0.58, scope: "unclear", needsMoreContext: true, signalKinds: [] };
  }

  const confidence = Math.min(0.96, 0.62 + orgHits.length * 0.045 + structuralHits.length * 0.04);
  return {
    shouldCreateQuest: true,
    confidence,
    scope: "organizational",
    needsMoreContext: sanitizedText.length < 24 && structuralHits.length < 2,
    signalKinds: [...new Set([...orgHits.slice(0, 4), ...structuralHits.slice(0, 3)])],
  };
}
