import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { categoryMeta } from "@/lib/quest-meta";
import type { Quest } from "@/types/quest";
import { DifficultyStars } from "@/components/quest/difficulty-stars";
import { StatusBadge } from "@/components/quest/status-badge";

export function QuestCard({ quest, featured = false }: { quest: Quest; featured?: boolean }) {
  return (
    <article className={`group relative flex min-h-[330px] flex-col overflow-hidden rounded-[28px] border p-6 transition-all hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(8,35,30,0.12)] sm:p-7 ${featured ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white"}`}>
      <div className="flex items-start justify-between gap-4">
        <DifficultyStars difficulty={quest.difficulty} className={featured ? "text-[var(--lime)] [&>span:last-child]:text-white/20" : ""} />
        <StatusBadge status={quest.status} />
      </div>
      <div className={`mt-6 text-[10px] font-black tracking-[0.17em] ${featured ? "text-[var(--teal)]" : "text-[var(--teal-dark)]"}`}>
        {categoryMeta[quest.category].shortLabel}
      </div>
      <h2 className="font-display mt-3 text-[1.55rem] font-black leading-[1.32] tracking-[-0.04em]">{quest.title}</h2>
      <p className={`mt-4 line-clamp-2 text-sm leading-6 ${featured ? "text-white/58" : "text-[var(--muted)]"}`}>{quest.description}</p>
      <div className={`mt-auto flex items-center justify-between border-t pt-5 ${featured ? "border-white/10" : "border-[var(--line)]"}`}>
        <span className={`flex items-center gap-2 text-xs font-bold ${featured ? "text-white/60" : "text-[var(--muted)]"}`}>
          <Users className="size-4" aria-hidden="true" />
          {quest.participantCount}人参加中
        </span>
        <Link
          href={`/quests/${quest.id}`}
          aria-label={`${quest.title}の詳細を見る`}
          className={`grid size-10 place-items-center rounded-full transition-transform group-hover:rotate-6 ${featured ? "bg-[var(--lime)] text-[var(--ink)]" : "bg-[var(--paper)] text-[var(--ink)] group-hover:bg-[var(--lime)]"}`}
        >
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
