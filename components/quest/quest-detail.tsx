"use client";

import Link from "next/link";
import { ArrowLeft, Check, ChevronRight, Circle, Lightbulb, ShieldCheck, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DifficultyStars } from "@/components/quest/difficulty-stars";
import { StatusBadge } from "@/components/quest/status-badge";
import { useQuests } from "@/components/quest/quest-provider";
import { categoryMeta, statusMeta } from "@/lib/quest-meta";
import type { Quest, QuestStatus } from "@/types/quest";

const statusOrder: QuestStatus[] = ["OPEN", "ACTIVE", "VERIFYING", "CLEAR"];
const progressByStatus: Record<QuestStatus, number> = { OPEN: 12, ACTIVE: 52, VERIFYING: 78, CLEAR: 100 };

export function QuestDetail({ questId, serverQuest }: { questId: string; serverQuest?: Quest }) {
  const { quests, joinedQuestIds, joinQuest } = useQuests();
  const quest = quests.find((item) => item.id === questId) ?? serverQuest;
  const joined = joinedQuestIds.includes(questId);

  if (!quest) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="font-display text-3xl font-black">QUESTが見つかりません</p>
        <Button asChild variant="outline" className="mt-6"><Link href="/quests">QUEST BOARDへ戻る</Link></Button>
      </div>
    );
  }

  const currentIndex = statusOrder.indexOf(quest.status);
  const participantCount = quest.participantCount + (joined && !quest.id.startsWith("local-") ? 1 : 0);

  return (
    <div className="pb-28">
      <section className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div className="absolute right-[-8rem] top-[-8rem] size-[28rem] rounded-full border-[80px] border-[var(--lime)]/5" />
        <div className="soft-noise relative mx-auto max-w-[1200px] px-5 py-9 sm:px-8 sm:py-14 lg:px-12">
          <Link href="/quests" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[10px] font-black tracking-[0.1em] text-white/60 transition hover:text-white"><ArrowLeft className="size-3.5" /> QUEST BOARD</Link>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_260px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-4"><DifficultyStars difficulty={quest.difficulty} className="text-[var(--lime)] [&>span:last-child]:text-white/15" /><span className="text-[10px] font-black tracking-[0.15em] text-[var(--teal)]">{categoryMeta[quest.category].shortLabel}</span></div>
              <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5.7rem)] font-black leading-[1.02] tracking-[-0.065em]">{quest.title}</h1>
              <p className="mt-6 max-w-3xl text-sm font-medium leading-7 text-white/58 sm:text-base">{quest.description}</p>
            </div>
            <div className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between"><StatusBadge status={quest.status} /><span className="text-xs font-black text-[var(--lime)]">{progressByStatus[quest.status]}%</span></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[var(--lime)]" style={{ width: `${progressByStatus[quest.status]}%` }} /></div>
              <p className="mt-3 text-[10px] leading-5 text-white/50">{statusMeta[quest.status].description}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1200px] gap-5 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1fr_340px] lg:px-12">
        <div className="space-y-5">
          <section className="rounded-[30px] border border-[var(--line)] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-2xl bg-[var(--lime)]"><Target className="size-5" /></span><div><p className="text-[10px] font-black tracking-[0.13em] text-[var(--teal-dark)]">ACTION</p><h2 className="font-display text-2xl font-black tracking-[-0.04em]">最初の一歩</h2></div></div>
            <ol className="mt-7 space-y-3">
              {quest.suggestedActions.map((action, index) => (
                <li key={action} className="flex items-center gap-4 rounded-[20px] bg-[var(--paper)] p-4 sm:p-5"><span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-white text-[10px] font-black">0{index + 1}</span><span className="text-sm font-bold leading-6">{action}</span><ChevronRight className="ml-auto size-4 shrink-0 text-[var(--muted)]" /></li>
              ))}
            </ol>
          </section>

          <section className="rounded-[30px] border border-[var(--line)] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><Lightbulb className="size-5 text-[var(--orange)]" /><h2 className="font-display text-2xl font-black tracking-[-0.04em]">改善アイデア</h2></div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] border border-[var(--line)] p-5"><div className="text-[10px] font-black text-[var(--teal-dark)]">SMALL START</div><p className="mt-3 text-sm font-bold leading-6">まず1週間だけ試し、使いづらかった点を短く集める。</p></div>
              <div className="rounded-[22px] border border-[var(--line)] p-5"><div className="text-[10px] font-black text-[var(--teal-dark)]">VERIFY</div><p className="mt-3 text-sm font-bold leading-6">迷う時間や確認回数が減ったかを、実施前後で比べる。</p></div>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-[30px] bg-[var(--lime)] p-6">
            <div className="flex items-center gap-2 text-xs font-black"><Users className="size-4" /> {participantCount}人が探索中</div>
            <p className="mt-4 text-sm font-bold leading-6">共感したら、改善の一歩を一緒に試してみませんか？</p>
            <Button type="button" onClick={() => joinQuest(quest.id)} disabled={joined} className="mt-6 w-full bg-[var(--ink)]">
              {joined ? <><Check className="size-4" />参加しています</> : "このQUESTに参加する"}
            </Button>
          </section>

          <section className="rounded-[30px] border border-[var(--line)] bg-white p-6">
            <h2 className="text-xs font-black tracking-[0.12em]">QUEST PROGRESS</h2>
            <ol className="mt-6 space-y-0">
              {statusOrder.map((status, index) => {
                const passed = index <= currentIndex;
                return (
                  <li key={status} className="relative flex gap-3 pb-6 last:pb-0">
                    {index < statusOrder.length - 1 && <span className={`absolute left-[9px] top-5 h-[calc(100%-2px)] w-0.5 ${index < currentIndex ? "bg-[var(--teal)]" : "bg-[var(--line)]"}`} />}
                    {passed ? <Check className="relative z-10 size-5 rounded-full bg-[var(--teal)] p-1 text-[var(--ink)]" /> : <Circle className="relative z-10 size-5 fill-white text-[var(--line)]" />}
                    <div><div className={`text-[10px] font-black tracking-[0.09em] ${passed ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>{status}</div><div className="mt-1 text-[10px] leading-4 text-[var(--muted)]">{statusMeta[status].description}</div></div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="rounded-[24px] border border-[var(--line)] bg-[var(--paper-strong)] p-5">
            <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.1em]"><ShieldCheck className="size-4 text-[var(--teal-dark)]" /> PRIVACY NOTE</div>
            <p className="mt-3 text-[11px] leading-5 text-[var(--muted)]">このQUESTは元相談、発言者、生成元を持ちません。内容と改善活動だけがQUEST Domainに存在します。</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
