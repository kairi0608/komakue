import { containsDirectPII } from "@/lib/privacy/sanitize";
import type { QuestCandidate } from "@/types/quest";

const forbiddenQuestKeys = new Set([
  "sourceUserId", "sourceSessionId", "speakerId", "originalText", "rawTranscript", "audioUrl", "originalMessageId",
  "source_user_id", "source_session_id", "speaker_id", "original_text", "raw_transcript", "audio_url", "original_message_id",
]);

export interface QuestValidationResult {
  safe: boolean;
  reasonCodes: string[];
}

export function validateQuestCandidate(candidate: QuestCandidate): QuestValidationResult {
  const reasons: string[] = [];
  const keys = Object.keys(candidate);
  if (keys.some((key) => forbiddenQuestKeys.has(key))) reasons.push("forbidden-source-link");

  if (candidate.shouldCreateQuest) {
    if (!candidate.title || !candidate.description || !candidate.category || !candidate.difficulty) reasons.push("incomplete-candidate");
    const publicText = [candidate.title, candidate.description, candidate.structuralIssue, ...candidate.suggestedActions].filter(Boolean).join(" ");
    if (containsDirectPII(publicText)) reasons.push("pii-detected");
    if (/[「『][^」』]+[」』]/.test(publicText)) reasons.push("direct-quote-detected");
    if (/\[(?:個人|組織単位|役職|連絡先|住所|識別番号|具体的な日時|発言内容)\]/.test(publicText)) reasons.push("redaction-marker-leaked");
  }

  return { safe: reasons.length === 0, reasonCodes: reasons };
}

export function assertQuestCandidateSafe(candidate: QuestCandidate) {
  const result = validateQuestCandidate(candidate);
  if (!result.safe) throw new Error("QUEST_CANDIDATE_UNSAFE");
  return candidate;
}
