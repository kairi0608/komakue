"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { mockQuests } from "@/lib/mock/quests";
import type { Quest, QuestCandidate } from "@/types/quest";

const LOCAL_QUESTS_KEY = "komaquest.public-quests.v1";
const JOINED_KEY = "komaquest.joined.v1";

interface QuestContextValue {
  quests: Quest[];
  joinedQuestIds: string[];
  addQuest: (candidate: QuestCandidate) => Quest;
  joinQuest: (id: string) => void;
}

const QuestContext = createContext<QuestContextValue | null>(null);

function readStoredQuests(): Quest[] {
  try {
    const value = window.localStorage.getItem(LOCAL_QUESTS_KEY);
    return value ? (JSON.parse(value) as Quest[]) : [];
  } catch {
    return [];
  }
}

function readJoined(): string[] {
  try {
    const value = window.localStorage.getItem(JOINED_KEY);
    return value ? (JSON.parse(value) as string[]) : [];
  } catch {
    return [];
  }
}

export function QuestProvider({ children }: { children: React.ReactNode }) {
  const [localQuests, setLocalQuests] = useState<Quest[]>([]);
  const [joinedQuestIds, setJoinedQuestIds] = useState<string[]>([]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setLocalQuests(readStoredQuests());
      setJoinedQuestIds(readJoined());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const addQuest = useCallback((candidate: QuestCandidate) => {
    if (!candidate.shouldCreateQuest || !candidate.title || !candidate.description || !candidate.category || !candidate.difficulty) {
      throw new Error("INVALID_QUEST_CANDIDATE");
    }
    const quest: Quest = {
      id: `local-${Date.now().toString(36)}`,
      title: candidate.title,
      description: candidate.description,
      category: candidate.category,
      difficulty: candidate.difficulty,
      status: "OPEN",
      participantCount: 1,
      suggestedActions: [...candidate.suggestedActions],
      createdAt: new Date().toISOString(),
    };
    setLocalQuests((current) => {
      const next = [quest, ...current];
      window.localStorage.setItem(LOCAL_QUESTS_KEY, JSON.stringify(next));
      return next;
    });
    setJoinedQuestIds((current) => {
      const next = current.includes(quest.id) ? current : [quest.id, ...current];
      window.localStorage.setItem(JOINED_KEY, JSON.stringify(next));
      return next;
    });
    return quest;
  }, []);

  const joinQuest = useCallback((id: string) => {
    setJoinedQuestIds((current) => {
      if (current.includes(id)) return current;
      const next = [id, ...current];
      window.localStorage.setItem(JOINED_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ quests: [...localQuests, ...mockQuests], joinedQuestIds, addQuest, joinQuest }),
    [localQuests, joinedQuestIds, addQuest, joinQuest],
  );

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
}

export function useQuests() {
  const context = useContext(QuestContext);
  if (!context) throw new Error("useQuests must be used within QuestProvider");
  return context;
}
