import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, EyeOff, LockKeyhole, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "KOMAQUESTとは", description: "誰が言ったかではなく、組織にどんな改善可能性があるかを扱うKOMAQUESTの設計思想。" };

export default function AboutPage() {
  return (
    <div className="pb-28">
      <section className="grid-surface border-b border-[var(--line)] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-[10px] font-black tracking-[0.16em] text-[var(--teal-dark)]">WHY KOMAQUEST</div>
          <h1 className="font-display mt-6 max-w-5xl text-[clamp(3.2rem,8vw,7rem)] font-black leading-[0.94] tracking-[-0.075em]">「誰が言ったか」を、<br /><span className="text-[var(--teal-dark)]">持ち込まない。</span></h1>
          <p className="mt-8 max-w-3xl text-base font-medium leading-8 text-[var(--muted)] sm:text-lg">KOMAQUESTは匿名掲示板でも、不満を収集する管理ツールでもありません。日常の相談に含まれる改善の可能性だけを、みんなで取り組めるQUESTへ変える仕組みです。</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { icon: MessageCircle, number: "01", title: "普通に話す", text: "投稿文を考える必要はありません。違和感、相談、愚痴、アイデアをそのまま話せます。" },
            { icon: EyeOff, number: "02", title: "個人を切り離す", text: "人名、部署、役職、連絡先、具体的な日時、直接引用をQUESTの前に取り除きます。" },
            { icon: Sparkles, number: "03", title: "構造だけを残す", text: "一人の問題ではなく、組織として変えられる仕組みに焦点を当ててQUESTを生成します。" },
          ].map(({ icon: Icon, number, title, text }) => <article key={number} className="rounded-[30px] border border-[var(--line)] bg-white p-7"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-2xl bg-[var(--lime)]"><Icon className="size-5" /></span><span className="text-xs font-black text-[var(--muted)]">{number}</span></div><h2 className="font-display mt-12 text-3xl font-black tracking-[-0.05em]">{title}</h2><p className="mt-4 text-sm leading-7 text-[var(--muted)]">{text}</p></article>)}
        </div>

        <section className="mt-16 overflow-hidden rounded-[36px] bg-[var(--ink)] text-white">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-10 lg:p-12"><div className="flex items-center gap-2 text-[10px] font-black tracking-[0.15em] text-[var(--teal)]"><LockKeyhole className="size-4" /> PRIVACY DOMAIN</div><div className="font-display mt-8 space-y-5 text-2xl font-black tracking-[-0.04em]"><p>Conversation</p><p className="text-white/25">↓</p><p>Temporary Processing</p><p className="text-white/25">↓</p><p>PII Removal</p><p className="text-white/25">↓</p><p>Structural Issue</p></div></div>
            <div className="bg-[#123f35] p-7 sm:p-10 lg:p-12"><div className="flex items-center gap-2 text-[10px] font-black tracking-[0.15em] text-[var(--lime)]"><ShieldCheck className="size-4" /> QUEST DOMAIN</div><div className="font-display mt-8 space-y-5 text-2xl font-black tracking-[-0.04em]"><p>Sanitized Candidate</p><p className="text-white/25">↓</p><p>QUEST BOARD</p><p className="text-white/25">↓</p><p>Action &amp; Verification</p><p className="text-white/25">↓</p><p className="text-[var(--lime)]">CLEAR</p></div></div>
          </div>
          <div className="border-t border-white/10 px-7 py-5 text-xs font-bold text-white/50 sm:px-10 lg:px-12">QUEST DomainからPrivacy Domainを逆引きする経路は作りません。</div>
        </section>

        <div className="mt-16 rounded-[32px] bg-[var(--lime)] p-8 text-center sm:p-12"><p className="text-xs font-black tracking-[0.14em] text-[var(--teal-dark)]">START A CONVERSATION</p><h2 className="font-display mt-4 text-4xl font-black tracking-[-0.055em] sm:text-5xl">小さな違和感から、探索を始めよう。</h2><Button asChild className="mt-7"><Link href="/consult">AIに相談する <ArrowRight className="size-4" /></Link></Button></div>
      </section>
    </div>
  );
}
