"use client";

import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { useQuests } from "@/components/quest/quest-provider";
import { QuestCard } from "@/components/quest/quest-card";
import { Button } from "@/components/ui/button";

export function ActivityView() {
  const { quests, joinedQuestIds } = useQuests();
  const joined = quests.filter((quest) => joinedQuestIds.includes(quest.id));
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-14 pb-28 sm:px-8 sm:py-20">
      <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.15em] text-[var(--teal-dark)]"><Sparkles className="size-4" /> MY ACTIVITY · DEVICE LOCAL</div>
      <h1 className="font-display mt-4 text-5xl font-black tracking-[-0.06em] sm:text-7xl">参加中の探索</h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)]">Prototypeでは、この端末で参加したQUESTだけをローカルに表示します。個人の相談履歴は保存しません。</p>
      {joined.length ? <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{joined.map((quest) => <QuestCard key={quest.id} quest={quest} />)}</div> : <div className="mt-10 rounded-[32px] border border-dashed border-[var(--line)] bg-white px-6 py-20 text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--lime)]"><Compass className="size-6" /></span><h2 className="font-display mt-6 text-2xl font-black">まだ参加中のQUESTはありません</h2><p className="mt-2 text-sm text-[var(--muted)]">気になる改善テーマを探してみましょう。</p><Button asChild className="mt-6"><Link href="/quests">QUEST BOARDへ <ArrowRight className="size-4" /></Link></Button></div>}
    </div>
  );
}
