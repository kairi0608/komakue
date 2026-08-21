import Link from "next/link";
import { ArrowRight, Check, ChevronDown, EyeOff, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = ["TALK", "AI", "PRIVACY", "QUEST", "ACTION", "CLEAR"];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="grid-surface relative border-b border-[var(--line)]">
        <div className="absolute -right-24 top-20 size-80 rounded-full bg-[var(--lime)]/35 blur-3xl" />
        <div className="absolute left-[48%] top-32 size-64 rounded-full bg-[var(--teal)]/20 blur-3xl" />
        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-12 lg:py-20">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 px-3 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[var(--teal-dark)] shadow-sm">
              <Sparkles className="size-3.5" aria-hidden="true" />
              ORGANIZATIONAL DISCOVERY PLATFORM
            </div>
            <h1 className="font-display text-[clamp(3.5rem,8vw,7.8rem)] font-black leading-[0.88] tracking-[-0.075em] text-[var(--ink)]">
              小さな声を、
              <span className="relative mt-3 block w-fit text-[var(--teal-dark)]">
                大きな前進へ。
                <span className="absolute -bottom-2 left-1 h-3 w-[94%] -rotate-1 rounded-full bg-[var(--lime)]/80 -z-10" />
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-balance text-base font-medium leading-8 text-[var(--muted)] sm:text-lg">
              「こうだったらいいのに」を、みんなのQUESTへ。日常の相談からAIが個人を切り離し、組織をよくする次の一歩を見つけます。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <Link href="/consult">
                  <MessageCircle className="size-5" aria-hidden="true" />
                  AIに相談する
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/quests">QUESTを見る</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-[var(--muted)]">
              <span className="flex items-center gap-1.5"><Check className="size-4 text-[var(--teal-dark)]" />相談内容は保存しません</span>
              <span className="flex items-center gap-1.5"><Check className="size-4 text-[var(--teal-dark)]" />APIキーなしで体験できます</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
            <div className="absolute -left-5 top-14 z-10 hidden rounded-2xl bg-[var(--orange)] px-4 py-3 text-xs font-black text-[var(--ink)] shadow-xl sm:block animate-float">
              個人ではなく、構造を見る
            </div>
            <div className="relative rotate-[1.5deg] rounded-[36px] bg-[var(--ink)] p-3 shadow-[0_32px_90px_rgba(8,35,30,0.26)]">
              <div className="soft-noise overflow-hidden rounded-[27px] bg-[#103d34] p-5 sm:p-8">
                <div className="flex items-center justify-between text-white/55">
                  <span className="text-[10px] font-black tracking-[0.18em]">QUEST FOUND</span>
                  <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold">DEMO · SAFE</span>
                </div>
                <div className="mt-16 text-[var(--lime)]" aria-label="難易度3">★★★</div>
                <div className="mt-4 text-[10px] font-black tracking-[0.18em] text-[var(--teal)]">ROLE / ONBOARDING</div>
                <h2 className="font-display mt-5 text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                  新しい仲間が、役割を見つけやすい仕組みを作ろう
                </h2>
                <div className="mt-8 rounded-[20px] border border-white/10 bg-white/6 p-4">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--lime)] text-[var(--ink)]">
                      <EyeOff className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-black text-white">Privacy transformed</div>
                      <p className="mt-1 text-[11px] leading-5 text-white/55">個人を特定できる情報と元の表現を取り除いています。</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs font-bold text-white/60">12 explorers</span>
                  <span className="rounded-full bg-[var(--lime)] px-3 py-1.5 text-[10px] font-black text-[var(--ink)]">OPEN</span>
                </div>
              </div>
            </div>
          </div>

          <ChevronDown className="absolute bottom-6 left-1/2 hidden size-5 -translate-x-1/2 text-[var(--muted)] lg:block" aria-hidden="true" />
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black tracking-[0.16em] text-[var(--teal-dark)]">HOW IT WORKS</p>
              <h2 className="font-display mt-3 max-w-2xl text-4xl font-black tracking-[-0.05em] sm:text-5xl">声の持ち主ではなく、<br />改善の可能性だけを残す。</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[var(--paper)] px-4 py-2 text-xs font-bold text-[var(--muted)]">
              <ShieldCheck className="size-4 text-[var(--teal-dark)]" /> PRIVACY BY DESIGN
            </div>
          </div>

          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((step, index) => (
              <li key={step} className="group relative rounded-[24px] border border-[var(--line)] bg-[var(--paper)] p-5 transition-all hover:-translate-y-1 hover:border-[var(--teal)] hover:bg-white">
                <span className="text-[10px] font-black text-[var(--muted)]">0{index + 1}</span>
                <div className="font-display mt-10 text-xl font-black tracking-[-0.03em]">{step}</div>
                {index < steps.length - 1 && <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden size-5 rounded-full bg-white p-1 text-[var(--teal-dark)] shadow sm:block lg:block" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
