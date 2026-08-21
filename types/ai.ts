import type { QuestCandidate } from "@/types/quest";

export type ConversationRole = "user" | "assistant";

export interface ConversationMessage {
  role: ConversationRole;
  content: string;
}

export type RemovedPIIKind =
  | "person"
  | "organization-unit"
  | "role"
  | "email"
  | "phone"
  | "address"
  | "identifier"
  | "social-id"
  | "specific-time"
  | "direct-quote";

export interface PrivacyTransformResult {
  /** Exists only inside the temporary Privacy Domain pipeline. */
  sanitizedText: string;
  removedKinds: RemovedPIIKind[];
  safeForProcessing: boolean;
}

export interface QuestAnalysisResponse {
  mode: "demo" | "ai";
  assistantMessage: string;
  candidate: QuestCandidate;
  privacy: {
    transformed: true;
    removedKinds: RemovedPIIKind[];
  };
}
