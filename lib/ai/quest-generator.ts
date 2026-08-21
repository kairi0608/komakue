import type { StructuralIssue, StructuralIssueKind } from "@/lib/ai/issue-extractor";
import type { QuestCandidate } from "@/types/quest";

type QuestTemplate = Pick<QuestCandidate, "title" | "description" | "suggestedActions">;

const templates: Record<StructuralIssueKind, QuestTemplate> = {
  "onboarding-clarity": {
    title: "新しく参加したメンバーが、自分の役割を見つけやすい仕組みを作ろう",
    description: "参加直後でも、期待されていることと次に取る行動を確認できる状態を目指します。",
    suggestedActions: ["最初の役割を1枚にまとめる", "相談相手と確認タイミングを決める", "参加後に迷った点を振り返る"],
  },
  "last-minute-workload": {
    title: "締切直前の修正作業が、一部のメンバーへ集中しない運用を作ろう",
    description: "依頼から確認までの余白を可視化し、急な修正と属人的な負担を減らします。",
    suggestedActions: ["提出前チェックの期限を決める", "レビュー担当を分散する", "急ぎ対応の発生理由を振り返る"],
  },
  "workload-balance": {
    title: "見えにくい作業を可視化し、助け合える分担に変えよう",
    description: "小さな作業や継続的な負担を共有し、偏りに早く気づける状態を作ります。",
    suggestedActions: ["見えにくい作業を棚卸しする", "交代できる作業を見つける", "負担感の変化を定期的に確認する"],
  },
  "information-flow": {
    title: "必要な背景と優先度が、迷わず伝わる共有の型を作ろう",
    description: "情報の受け手が目的を理解しやすく、確認や手戻りを減らせる連携を目指します。",
    suggestedActions: ["共有時の必須項目を3つに絞る", "確認できる窓口を決める", "伝達後の手戻りを振り返る"],
  },
  "meeting-followthrough": {
    title: "会議で決まったことが、迷わず次の行動につながる形を作ろう",
    description: "決定事項、担当、期限を短く共有し、会議後の確認コストを減らします。",
    suggestedActions: ["終了前に決定事項を確認する", "担当と期限を共通欄へ記録する", "次回に実行状況を確認する"],
  },
  "tool-friction": {
    title: "よく使うツールの迷いを、短時間で解決できるガイドを作ろう",
    description: "つまずきやすい操作を短い手順にし、質問する側と答える側の負担を軽くします。",
    suggestedActions: ["質問の多い操作を集める", "1画面の手順にまとめる", "初めて使う人に試してもらう"],
  },
  "work-environment": {
    title: "異なる働き方を尊重できる、心地よい環境のルールを作ろう",
    description: "集中と相談のしやすさを両立し、それぞれが力を発揮できる状態を目指します。",
    suggestedActions: ["困りやすい場面を整理する", "小さな合図や時間帯を試す", "1週間後に使いやすさを確認する"],
  },
  "role-clarity": {
    title: "メンバーが役割と次の一歩を、自分で確認できる状態を作ろう",
    description: "担当範囲と相談先を分かりやすくし、迷いと作業の重なりを減らします。",
    suggestedActions: ["役割を短い言葉で一覧にする", "迷ったときの相談先を決める", "月に一度役割を見直す"],
  },
  "participation-culture": {
    title: "立場に関係なく、改善アイデアを出しやすい時間を作ろう",
    description: "発言量に左右されず、日々の気づきがチームの検討材料になる方法を試します。",
    suggestedActions: ["個別記入の時間を先に設ける", "提案と評価の時間を分ける", "小さく試せる案を選ぶ"],
  },
  "general-coordination": {
    title: "日々の小さな迷いを、チームで改善できる流れを作ろう",
    description: "気づきを共有し、無理のない範囲で改善を試せる仕組みを作ります。",
    suggestedActions: ["迷いが生まれる場面を整理する", "小さく試せる変更を選ぶ", "変化を短く振り返る"],
  },
};

export function generateQuestCandidate(issue: StructuralIssue, confidence: number): QuestCandidate {
  const template = templates[issue.kind];
  return {
    shouldCreateQuest: true,
    title: template.title,
    description: template.description,
    category: issue.category,
    difficulty: issue.estimatedDifficulty,
    structuralIssue: issue.summary,
    suggestedActions: [...template.suggestedActions],
    confidence: Math.min(0.98, Math.max(0.5, confidence + issue.signalCount * 0.015)),
  };
}

export function emptyQuestCandidate(confidence = 0.9): QuestCandidate {
  return {
    shouldCreateQuest: false,
    title: null,
    description: null,
    category: null,
    difficulty: null,
    structuralIssue: null,
    suggestedActions: [],
    confidence,
  };
}
