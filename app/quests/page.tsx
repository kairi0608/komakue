import type { Metadata } from "next";
import { Compass, ShieldCheck } from "lucide-react";
import { QuestBoard } from "@/components/quest/quest-board";

export const metadata: Metadata = {
  title: "QUEST BOARD",
  description: "個人から切り離された組織改善QUESTを探し、参加できます。",
};

export default function QuestsPage() {
  return (
    <div className="pb-28">
      <section className="border-b border-[var(--line)] bg-[var(--ink)] text-white">
        <div className="soft-noise mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.16em] text-[var(--teal)]"><Compass className="size-4" /> ORGANIZATIONAL QUEST MAP</div>
              <h1 className="font-display mt-5 text-[clamp(3rem,7vw,6.8rem)] font-black leading-[0.9] tracking-[-0.07em]">QUEST<br /><span className="text-[var(--lime)]">BOARD</span></h1>
              <p className="mt-6 max-w-2xl text-sm font-medium leading-7 text-white/58 sm:text-base">誰が言ったかではなく、どんな改善の可能性があるか。内容に共感したQUESTへ参加し、次の一歩を一緒に作れます。</p>
            </div>
            <div className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/5 p-4">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--lime)] text-[var(--ink)]"><ShieldCheck className="size-5" /></span>
              <div><div className="text-xs font-black">SOURCELESS BY DESIGN</div><div className="mt-1 text-[10px] text-white/50">出所・発言者・元相談を表示しません</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <QuestBoard />
      </section>
    </div>
  );
}
