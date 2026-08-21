import type { RemovedPIIKind } from "@/types/ai";

interface SanitizationRule {
  kind: RemovedPIIKind;
  pattern: RegExp;
  replacement: string;
}

const rules: SanitizationRule[] = [
  { kind: "email", pattern: /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/gi, replacement: "[連絡先]" },
  { kind: "phone", pattern: /(?:\+?81[-\s]?)?0\d{1,4}[-\s]?\d{1,4}[-\s]?\d{3,4}/g, replacement: "[連絡先]" },
  { kind: "identifier", pattern: /(?:社員|職員|学籍|学生)(?:番号|ID)?\s*[:：#-]?\s*[A-Z0-9-]{4,}/gi, replacement: "[識別番号]" },
  { kind: "social-id", pattern: /(?:LINE|Slack|Teams|X|Twitter|Instagram|SNS)(?:\s*ID)?\s*[:：@]\s*[\w.-]+/gi, replacement: "[連絡先]" },
  { kind: "address", pattern: /(?:東京都|北海道|(?:京都|大阪)府|.{2,3}県)[^\s、。]{2,30}(?:市|区|町|村|丁目|番地)[^\s、。]*/g, replacement: "[住所]" },
  {
    kind: "organization-unit",
    pattern: /(?:営業|人事|総務|開発|企画|経理|法務|広報|販売|技術|研究|制作|マーケティング|カスタマーサクセス)(?:本部|事業部|部|課|室|チーム)/g,
    replacement: "[組織単位]",
  },
  { kind: "person", pattern: /の[一-龯々]{1,5}(?:です|と申します)/g, replacement: "の[個人]です" },
  { kind: "person", pattern: /[一-龯々]{1,5}(?:さん|くん|君|ちゃん|氏|先生|教授|先輩|後輩)/g, replacement: "[個人]" },
  { kind: "person", pattern: /[一-龯々]{1,5}(?=(?:部長|課長|係長|室長|主任|マネージャー))/g, replacement: "[個人]" },
  { kind: "role", pattern: /(?:部長|課長|係長|室長|主任|マネージャー|代表|学長|校長|ゼミ長)/g, replacement: "[役職]" },
  {
    kind: "specific-time",
    pattern: /(?:毎週|今週|先週|来週)?\s*(?:月|火|水|木|金|土|日)曜(?:日)?\s*(?:の)?\s*\d{1,2}(?::|時)\d{0,2}(?:分)?/g,
    replacement: "[具体的な日時]",
  },
  { kind: "specific-time", pattern: /\d{4}年\d{1,2}月\d{1,2}日(?:\s*\d{1,2}時(?:\d{1,2}分)?)?/g, replacement: "[具体的な日時]" },
  { kind: "direct-quote", pattern: /[「『][^」』]{1,160}[」』]/g, replacement: "[発言内容]" },
];

export function sanitizeTemporaryText(input: string): { text: string; removedKinds: RemovedPIIKind[] } {
  let text = input.normalize("NFKC").replace(/[\u0000-\u001F\u007F]/g, " ");
  const removed = new Set<RemovedPIIKind>();

  for (const rule of rules) {
    if (rule.pattern.test(text)) {
      removed.add(rule.kind);
      rule.pattern.lastIndex = 0;
      text = text.replace(rule.pattern, rule.replacement);
    }
    rule.pattern.lastIndex = 0;
  }

  return {
    text: text.replace(/\s+/g, " ").trim().slice(0, 6000),
    removedKinds: [...removed],
  };
}

export function containsDirectPII(input: string): boolean {
  return rules.some((rule) => {
    rule.pattern.lastIndex = 0;
    const found = rule.pattern.test(input);
    rule.pattern.lastIndex = 0;
    return found;
  });
}
