import { containsDirectPII, sanitizeTemporaryText } from "@/lib/privacy/sanitize";
import type { PrivacyTransformResult } from "@/types/ai";

/** Privacy-domain entry point. The returned text must never be persisted. */
export function transformPrivacy(rawConversation: string): PrivacyTransformResult {
  const { text, removedKinds } = sanitizeTemporaryText(rawConversation);
  return {
    sanitizedText: text,
    removedKinds,
    safeForProcessing: !containsDirectPII(text),
  };
}
