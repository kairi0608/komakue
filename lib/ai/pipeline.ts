import { classifyConversation } from "@/lib/ai/classifier";
import { extractStructuralIssue } from "@/lib/ai/issue-extractor";
import { getAIProvider } from "@/lib/ai/provider";
import { transformPrivacy } from "@/lib/ai/privacy";
import { emptyQuestCandidate, generateQuestCandidate } from "@/lib/ai/quest-generator";
import { assertQuestCandidateSafe } from "@/lib/ai/quest-validator";
import type { ConversationMessage, QuestAnalysisResponse } from "@/types/ai";

function personalSupportMessage() {
  return "話してくれてありがとうございます。これは今のところ個人的な相談として受け止めました。無理にQUESTにはしません。もう少し話したいことがあれば、ここで続けてください。";
}

function clarificationMessage(text: string) {
  if (/新人|新しく|参加/.test(text)) {
    return "その状況は、最初の説明が足りない感じでしょうか？ それとも説明のあとに、次に何をすればよいか迷うことが多いでしょうか？";
  }
  return "その違和感は、ほかのメンバーにも起こりそうな仕組みの問題でしょうか？ どんな場面で繰り返しているか、話せる範囲でもう少し教えてください。";
}

export async function runQuestPipeline(messages: ConversationMessage[]): Promise<QuestAnalysisResponse> {
  let rawConversation = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content)
    .join("\n");

  const privacy = transformPrivacy(rawConversation);
  rawConversation = "";
  const classification = classifyConversation(privacy.sanitizedText);
  const provider = getAIProvider();

  if (classification.scope === "personal") {
    return {
      mode: provider.mode,
      assistantMessage: personalSupportMessage(),
      candidate: emptyQuestCandidate(classification.confidence),
      privacy: { transformed: true, removedKinds: privacy.removedKinds },
    };
  }

  if (!classification.shouldCreateQuest || classification.needsMoreContext) {
    return {
      mode: provider.mode,
      assistantMessage: clarificationMessage(privacy.sanitizedText),
      candidate: emptyQuestCandidate(classification.confidence),
      privacy: { transformed: true, removedKinds: privacy.removedKinds },
    };
  }

  if (!privacy.safeForProcessing) throw new Error("PRIVACY_TRANSFORM_INCOMPLETE");

  const issue = extractStructuralIssue(privacy.sanitizedText);
  const deterministicCandidate = generateQuestCandidate(issue, classification.confidence);
  const candidate = assertQuestCandidateSafe(await provider.generate({ structuralIssue: issue, deterministicCandidate }));

  return {
    mode: provider.mode,
    assistantMessage: "お話の中に、個人ではなく仕組みとして改善できそうな可能性が見つかりました。個人を特定できる情報を取り除き、QUEST候補に変換しました。",
    candidate,
    privacy: { transformed: true, removedKinds: privacy.removedKinds },
  };
}
