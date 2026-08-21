import type { QuestDifficulty } from "@/types/quest";
import { cn } from "@/lib/utils";

export function DifficultyStars({ difficulty, className }: { difficulty: QuestDifficulty; className?: string }) {
  return (
    <span className={cn("font-bold tracking-[0.08em] text-[var(--teal-dark)]", className)} aria-label={`難易度 ${difficulty} / 5`}>
      <span aria-hidden="true">{"★".repeat(difficulty)}</span>
      <span className="text-[var(--line)]" aria-hidden="true">{"★".repeat(5 - difficulty)}</span>
    </span>
  );
}
