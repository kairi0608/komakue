export type QuestDifficulty = 1 | 2 | 3 | 4 | 5;

export type QuestStatus = "OPEN" | "ACTIVE" | "VERIFYING" | "CLEAR";

export type QuestCategory =
  | "communication"
  | "role"
  | "workflow"
  | "environment"
  | "onboarding"
  | "meeting"
  | "culture"
  | "tools"
  | "other";

/**
 * Public QUEST-domain object. Intentionally contains no source identifiers,
 * raw conversation, transcript, or reversible link to the privacy domain.
 */
export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  status: QuestStatus;
  participantCount: number;
  suggestedActions: string[];
  createdAt: string;
}

export interface QuestCandidate {
  shouldCreateQuest: boolean;
  title: string | null;
  description: string | null;
  category: QuestCategory | null;
  difficulty: QuestDifficulty | null;
  structuralIssue: string | null;
  suggestedActions: string[];
  confidence: number;
}
