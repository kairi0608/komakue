import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, Compass, Lightbulb, LockKeyhole, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";
import { adminSummary } from "@/lib/mock/admin";
import { mockQuests } from "@/lib/mock/quests";
import { categoryMeta } from "@/lib/quest-meta";
import { StatusBadge } from "@/components/quest/status-badge";

export const metadata: Metadata = {
  title: "管理者ダッシュボード",
  description: "個人情報を含まないQUEST統計と組織改善の傾向を確認します。",
};

const maxWeekly = Math.max(...adminSummary.weeklyClear);

export default function AdminPage() {
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#eef1e9] pb-24">
      <header className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-5 py-7 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.14em] text-[var(--teal-dark)]"><LockKeyhole className="size-3.5" /> ORGANIZATION VIEW · PROTOTYPE</div>
            <h1 className="font-display mt-2 text-3xl font-black tracking-[-0.05em] sm:text-4xl">Discovery Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-[var(--line)] px-4 py-2 text-xs font-bold">2026年8月</div>
            <Link href="/quests" className="grid size-10 place-items-center rounded-full bg-[var(--ink)] text-[var(--lime)]" aria-label="QUEST BOARDへ"><Compass className="size-4" /></Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "今月のQUEST", value: adminSummary.monthlyQuests, note: "+12% 前月比", icon: Sparkles, color: "bg-[var(--lime)]" },
            { label: "CLEAR", value: adminSummary.clear, note: "達成した改善", icon: CheckCircle2, color: "bg-[var(--teal)]" },
            { label: "参加アクション", value: adminSummary.activeParticipants, note: "+26 今月", icon: Users, color: "bg-[#ffd1bd]" },
            { label: "CLEAR率", value: `${adminSummary.clearRate}%`, note: "+8pt 四半期", icon: TrendingUp, color: "bg-white" },
          ].map(({ label, value, note, icon: Icon, color }) => (
            <article key={label} className={`rounded-[26px] border border-[var(--line)] p-5 ${color}`}>
              <div className="flex items-center justify-between"><span className="text-xs font-black text-[var(--muted)]">{label}</span><Icon className="size-4 text-[var(--ink)]" /></div>
              <div className="font-display mt-7 text-5xl font-black tracking-[-0.06em]">{value}</div>
              <div className="mt-3 text-[10px] font-bold text-[var(--muted)]">{note}</div>
            </article>
          ))}
        </section>

        <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_.6fr]">
          <section className="rounded-[30px] border border-[var(--line)] bg-white p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div><div className="flex items-center gap-2 text-[10px] font-black tracking-[0.13em] text-[var(--teal-dark)]"><BarChart3 className="size-4" /> IMPROVEMENT TREND</div><h2 className="font-display mt-2 text-2xl font-black tracking-[-0.04em]">QUEST CLEARの推移</h2></div>
              <div className="flex gap-4 text-[10px] font-bold text-[var(--muted)]"><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[var(--teal-dark)]" />累計CLEAR率</span></div>
            </div>
            <div className="mt-9 grid h-52 grid-cols-8 items-end gap-2 border-b border-[var(--line)] sm:gap-4">
              {adminSummary.weeklyClear.map((value, index) => (
                <div key={index} className="group relative flex h-full items-end justify-center">
                  <div className="w-full max-w-12 rounded-t-xl bg-[var(--teal)] transition-colors group-hover:bg-[var(--teal-dark)]" style={{ height: `${Math.max(10, (value / maxWeekly) * 100)}%` }}><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-black opacity-0 transition-opacity group-hover:opacity-100">{value}%</span></div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-8 text-center text-[9px] font-bold text-[var(--muted)]">{["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map((week) => <span key={week}>{week}</span>)}</div>
          </section>

          <section className="relative overflow-hidden rounded-[30px] bg-[var(--ink)] p-6 text-white sm:p-7">
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-[var(--lime)]/10 blur-2xl" />
            <div className="relative flex items-center gap-2 text-[10px] font-black tracking-[0.13em] text-[var(--lime)]"><Lightbulb className="size-4" /> KOMA AI INSIGHT</div>
            <p className="font-display relative mt-8 text-2xl font-black leading-[1.45] tracking-[-0.035em]">{adminSummary.insight}</p>
            <div className="relative mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-[10px] font-bold text-white/45"><ShieldCheck className="size-4 text-[var(--teal)]" /> QUEST統計のみを分析</div>
          </section>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <section className="rounded-[30px] border border-[var(--line)] bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-black tracking-[-0.04em]">増加しているテーマ</h2>
            <div className="mt-6 space-y-3">
              {adminSummary.risingThemes.map((theme, index) => (
                <div key={theme.category} className="flex items-center gap-4 rounded-[20px] bg-[var(--paper)] p-4"><span className="grid size-9 place-items-center rounded-full bg-white text-xs font-black">0{index + 1}</span><div className="flex-1"><div className="text-sm font-black">{categoryMeta[theme.category].label}</div><div className="mt-2 h-1.5 rounded-full bg-[var(--line)]"><div className="h-full rounded-full bg-[var(--teal)]" style={{ width: `${Math.min(100, theme.change * 2)}%` }} /></div></div><span className="flex items-center gap-1 text-sm font-black text-[var(--teal-dark)]"><ArrowUpRight className="size-4" />+{theme.change}%</span></div>
              ))}
            </div>
          </section>

          <section className="rounded-[30px] border border-[var(--line)] bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-black tracking-[-0.04em]">改善傾向</h2>
            <div className="mt-6">
              {adminSummary.improvingThemes.map((theme) => (
                <div key={theme.category} className="flex items-center justify-between rounded-[22px] border border-[var(--line)] p-5"><div><div className="text-sm font-black">{categoryMeta[theme.category].label}</div><div className="mt-1 text-[10px] font-bold text-[var(--muted)]">関連QUESTの発生が減少</div></div><span className="flex items-center gap-1 rounded-full bg-[var(--lime)] px-3 py-2 text-sm font-black"><ArrowDownRight className="size-4" />-{theme.change}%</span></div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-[22px] bg-[var(--paper)] p-5"><div><div className="text-[10px] font-black text-[var(--muted)]">NEXT CHECK</div><p className="mt-2 text-sm font-bold">改善が定着したか、翌月も確認します</p></div><ArrowRight className="size-5 text-[var(--teal-dark)]" /></div>
          </section>
        </div>

        <section className="mt-4 overflow-hidden rounded-[30px] border border-[var(--line)] bg-white">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5 sm:px-7"><div><div className="text-[10px] font-black tracking-[0.12em] text-[var(--teal-dark)]">QUEST ACTIVITY</div><h2 className="font-display mt-1 text-2xl font-black tracking-[-0.04em]">注目されている改善活動</h2></div><span className="hidden text-[10px] font-bold text-[var(--muted)] sm:block">発言者・元相談データは存在しません</span></div>
          <div className="divide-y divide-[var(--line)]">
            {mockQuests.slice(0, 4).map((quest) => (
              <Link key={quest.id} href={`/quests/${quest.id}`} className="grid gap-3 px-6 py-5 transition hover:bg-[var(--paper)] sm:grid-cols-[150px_1fr_auto] sm:items-center sm:px-7"><div className="text-[10px] font-black tracking-[0.1em] text-[var(--teal-dark)]">{categoryMeta[quest.category].shortLabel}</div><div className="text-sm font-black leading-6">{quest.title}</div><div className="flex items-center gap-3"><StatusBadge status={quest.status} /><span className="text-xs font-bold text-[var(--muted)]">{quest.participantCount}人</span></div></Link>
            ))}
          </div>
        </section>

        <div className="mt-4 flex items-start gap-3 rounded-[24px] border border-[var(--line)] bg-[#e3e8df] p-5 text-xs leading-6 text-[var(--muted)]"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-[var(--teal-dark)]" /><p><strong className="text-[var(--ink)]">Privacy boundary:</strong> この画面が扱うのはQUEST、カテゴリ、難易度、状態、参加状況、組織統計だけです。元相談、発言者、生成元ユーザーへ接続する識別子はデータモデルにありません。</p></div>
      </div>
    </div>
  );
}
