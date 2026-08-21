"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { QuestCard } from "@/components/quest/quest-card";
import { useQuests } from "@/components/quest/quest-provider";
import { categoryMeta } from "@/lib/quest-meta";
import { cn } from "@/lib/utils";
import type { QuestCategory, QuestStatus } from "@/types/quest";

type StatusFilter = "ALL" | QuestStatus;
type SortOption = "featured" | "newest" | "difficulty" | "participants";
const statuses: StatusFilter[] = ["ALL", "OPEN", "ACTIVE", "VERIFYING", "CLEAR"];

export function QuestBoard() {
  const { quests } = useQuests();
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [category, setCategory] = useState<"all" | QuestCategory>("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return [...quests]
      .filter((quest) => status === "ALL" || quest.status === status)
      .filter((quest) => category === "all" || quest.category === category)
      .filter((quest) => !normalizedQuery || `${quest.title} ${quest.description} ${categoryMeta[quest.category].label}`.toLowerCase().includes(normalizedQuery))
      .sort((a, b) => {
        if (sort === "newest") return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        if (sort === "difficulty") return b.difficulty - a.difficulty;
        if (sort === "participants") return b.participantCount - a.participantCount;
        return b.participantCount * 2 + b.difficulty - (a.participantCount * 2 + a.difficulty);
      });
  }, [quests, status, category, sort, query]);

  return (
    <div>
      <div className="rounded-[28px] border border-[var(--line)] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">QUESTを検索</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="キーワードでQUESTを探す" className="h-12 w-full rounded-2xl border border-[var(--line)] bg-[var(--paper)] pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[var(--teal-dark)] focus:ring-2 focus:ring-[var(--teal)]/20" />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <label className="relative">
              <span className="sr-only">カテゴリ</span>
              <select value={category} onChange={(event) => setCategory(event.target.value as "all" | QuestCategory)} className="h-12 w-full appearance-none rounded-2xl border border-[var(--line)] bg-white pl-4 pr-9 text-xs font-bold outline-none focus:border-[var(--teal-dark)] sm:w-44">
                <option value="all">すべてのカテゴリ</option>
                {Object.entries(categoryMeta).map(([value, meta]) => <option key={value} value={value}>{meta.label}</option>)}
              </select>
              <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
            </label>
            <label>
              <span className="sr-only">並び替え</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="h-12 w-full rounded-2xl border border-[var(--line)] bg-white px-4 text-xs font-bold outline-none focus:border-[var(--teal-dark)] sm:w-36">
                <option value="featured">注目順</option>
                <option value="newest">新着順</option>
                <option value="difficulty">難易度順</option>
                <option value="participants">参加者数順</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="状態で絞り込む">
          {statuses.map((item) => (
            <button key={item} type="button" onClick={() => setStatus(item)} aria-pressed={status === item} className={cn("shrink-0 rounded-full px-4 py-2 text-[10px] font-black tracking-[0.08em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]", status === item ? "bg-[var(--ink)] text-white" : "bg-[var(--paper)] text-[var(--muted)] hover:text-[var(--ink)]")}>
              {item === "ALL" ? "すべて" : item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between">
        <p className="text-sm font-bold"><span className="text-xl font-black">{filtered.length}</span> QUESTS</p>
        <p className="text-xs text-[var(--muted)]">内容だけを表示しています</p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((quest, index) => <QuestCard key={quest.id} quest={quest} featured={sort === "featured" && index === 0} />)}
        </div>
      ) : (
        <div className="mt-5 rounded-[28px] border border-dashed border-[var(--line)] bg-white px-6 py-20 text-center">
          <p className="font-display text-2xl font-black">該当するQUESTはありません</p>
          <p className="mt-2 text-sm text-[var(--muted)]">条件を少し広げて探してみてください。</p>
        </div>
      )}
    </div>
  );
}
