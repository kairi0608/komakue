"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Bot, Check, EyeOff, LoaderCircle, LockKeyhole, Send, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DifficultyStars } from "@/components/quest/difficulty-stars";
import { useQuests } from "@/components/quest/quest-provider";
import { categoryMeta } from "@/lib/quest-meta";
import type { ConversationMessage, QuestAnalysisResponse } from "@/types/ai";

const initialMessage: ConversationMessage = {
  role: "assistant",
  content: "今日はどんなことがありましたか？ 不満でも、ちょっとした違和感でも、まとまっていなくて大丈夫です。",
};

const starters = [
  "新しく入った人が、何をすればいいか迷っているみたいです",
  "会議のあと、誰が何をするのか曖昧になります",
  "細かい作業がいつも同じ人に集まっています",
];

export function ConsultExperience() {
  const router = useRouter();
  const { addQuest } = useQuests();
  const [messages, setMessages] = useState<ConversationMessage[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<QuestAnalysisResponse | null>(null);
  const [error, setError] = useState("");
  const scrollAnchorRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, analysis, loading]);

  async function submitMessage(content: string) {
    const clean = content.trim();
    if (!clean || loading) return;
    const nextMessages = [...messages, { role: "user" as const, content: clean }];
    setMessages(nextMessages);
    setDraft("");
    setAnalysis(null);
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const payload = (await response.json()) as QuestAnalysisResponse | { error?: string };
      if (!response.ok || !("assistantMessage" in payload)) throw new Error("ANALYSIS_FAILED");
      setMessages((current) => [...current, { role: "assistant", content: payload.assistantMessage }]);
      setAnalysis(payload);
    } catch {
      setError("QUEST分析中に問題が発生しました。入力内容は保存されていません。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void submitMessage(draft);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void submitMessage(draft);
    }
  }

  function confirmCandidate() {
    if (!analysis?.candidate.shouldCreateQuest) return;
    const quest = addQuest(analysis.candidate);
    router.push(`/quests/${quest.id}`);
  }

  function continueTalk() {
    setAnalysis(null);
    textareaRef.current?.focus();
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1440px] lg:grid-cols-[330px_1fr]">
      <aside className="hidden border-r border-[var(--line)] bg-white p-8 lg:flex lg:flex-col">
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--lime)] px-3 py-1.5 text-[10px] font-black tracking-[0.1em]">
          <ShieldCheck className="size-3.5" /> PRIVACY FIRST
        </div>
        <h1 className="font-display mt-6 text-4xl font-black leading-tight tracking-[-0.05em]">話すのは自由。<br />残るのは構造。</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">相談はこの画面の一時メモリだけで扱い、QUESTへ元の言葉や発言者を引き継ぎません。</p>

        <ol className="mt-10 space-y-1">
          {[
            ["01", "PII DETECTION", "個人特定情報を検出"],
            ["02", "DE-IDENTIFY", "人・部署・日時を分離"],
            ["03", "CLASSIFY", "個人相談と組織課題を判定"],
            ["04", "STRUCTURE", "改善可能な構造を抽出"],
            ["05", "SAFE QUEST", "安全性を再検証"],
          ].map(([number, title, description], index) => (
            <li key={title} className="relative flex gap-4 pb-6">
              {index < 4 && <span className="absolute left-[15px] top-8 h-[calc(100%-20px)] w-px bg-[var(--line)]" />}
              <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[9px] font-black">{number}</span>
              <div>
                <div className="text-[10px] font-black tracking-[0.11em] text-[var(--teal-dark)]">{title}</div>
                <div className="mt-1 text-xs font-bold text-[var(--muted)]">{description}</div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-auto rounded-[22px] bg-[var(--ink)] p-5 text-white">
          <LockKeyhole className="size-5 text-[var(--lime)]" />
          <p className="mt-3 text-xs font-black">DEMO MODE</p>
          <p className="mt-1 text-[11px] leading-5 text-white/55">APIキーなしでも、すべての変換ステップを体験できます。</p>
        </div>
      </aside>

      <section className="flex min-w-0 flex-col bg-[var(--paper)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--paper)]/90 px-5 py-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <span className="relative grid size-10 place-items-center rounded-full bg-[var(--ink)] text-[var(--lime)]">
              <Bot className="size-5" aria-hidden="true" />
              <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-[var(--paper)] bg-[var(--teal)]" />
            </span>
            <div>
              <div className="text-sm font-black">KOMA AI</div>
              <div className="text-[10px] font-bold text-[var(--muted)]">聞く・分ける・見つける</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-[9px] font-black tracking-[0.08em] text-[var(--teal-dark)]">
            <EyeOff className="size-3.5" /> NO RAW SAVE
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-44 pt-7 sm:px-8 sm:pt-10">
          <div className="space-y-6" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                {message.role === "assistant" && <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[var(--lime)]"><Sparkles className="size-3.5" /></span>}
                <div className={`max-w-[82%] rounded-[24px] px-5 py-4 text-sm font-medium leading-7 shadow-sm sm:max-w-[72%] ${message.role === "user" ? "rounded-br-md bg-[var(--ink)] text-white" : "rounded-bl-md border border-[var(--line)] bg-white text-[var(--ink)]"}`}>
                  {message.content}
                </div>
                {message.role === "user" && <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--muted)]"><UserRound className="size-3.5" /></span>}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-xs font-bold text-[var(--muted)]">
                <span className="grid size-8 place-items-center rounded-full bg-[var(--ink)] text-[var(--lime)]"><LoaderCircle className="size-3.5 animate-spin" /></span>
                個人情報を切り離し、改善の構造を探しています…
              </div>
            )}

            {analysis?.candidate.shouldCreateQuest && analysis.candidate.title && analysis.candidate.category && analysis.candidate.difficulty && (
              <article className="ml-0 overflow-hidden rounded-[30px] border border-[var(--teal)] bg-white shadow-[0_22px_60px_rgba(8,35,30,0.12)] sm:ml-11">
                <div className="flex items-center justify-between bg-[var(--ink)] px-5 py-4 text-white sm:px-7">
                  <div className="flex items-center gap-2 text-xs font-black"><Sparkles className="size-4 text-[var(--lime)]" /> 組織をより良くするQUEST候補が見つかりました</div>
                  <span className="hidden rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-bold sm:block">{analysis.mode === "demo" ? "DEMO" : "AI"}</span>
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <DifficultyStars difficulty={analysis.candidate.difficulty} />
                    <span className="text-[10px] font-black tracking-[0.14em] text-[var(--teal-dark)]">{categoryMeta[analysis.candidate.category].shortLabel}</span>
                  </div>
                  <h2 className="font-display mt-5 text-2xl font-black leading-tight tracking-[-0.04em] sm:text-3xl">{analysis.candidate.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{analysis.candidate.description}</p>
                  <div className="mt-6 flex items-start gap-3 rounded-[18px] bg-[var(--paper)] p-4 text-xs leading-5 text-[var(--muted)]">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--teal-dark)]" />
                    このQUESTは個人を特定できる情報と元発言を除いて生成されています。相談との逆引き情報は持ちません。
                  </div>
                  <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                    <Button type="button" variant="accent" onClick={confirmCandidate} className="sm:flex-1">QUESTを確認 <ArrowRight className="size-4" /></Button>
                    <Button type="button" variant="outline" onClick={continueTalk} className="sm:flex-1">相談を続ける</Button>
                  </div>
                </div>
              </article>
            )}

            {analysis && !analysis.candidate.shouldCreateQuest && analysis.privacy.transformed && (
              <div className="ml-0 flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-[11px] font-bold text-[var(--muted)] sm:ml-11">
                <Check className="size-4 text-[var(--teal-dark)]" /> Privacy Transformationを通過しました。無理なQUEST化はしていません。
              </div>
            )}

            {error && <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-[var(--danger)]">{error}</div>}
            <div ref={scrollAnchorRef} />
          </div>

          {messages.length === 1 && (
            <div className="mt-8 sm:ml-11">
              <p className="mb-3 text-[10px] font-black tracking-[0.12em] text-[var(--muted)]">たとえば、こんな話から</p>
              <div className="flex flex-col gap-2">
                {starters.map((starter) => <button key={starter} type="button" onClick={() => void submitMessage(starter)} className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-left text-xs font-bold leading-5 text-[var(--muted)] transition hover:border-[var(--teal)] hover:text-[var(--ink)]"><span>{starter}</span><ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-1" /></button>)}
              </div>
            </div>
          )}
        </div>

        <div className="fixed inset-x-0 bottom-[80px] z-40 px-3 md:bottom-0 lg:left-[330px] lg:pl-0">
          <div className="mx-auto max-w-4xl bg-gradient-to-t from-[var(--paper)] via-[var(--paper)] to-transparent px-1 pb-4 pt-8 sm:px-8 sm:pb-6">
            <form onSubmit={handleSubmit} className="rounded-[26px] border border-[var(--line)] bg-white p-2 shadow-[0_16px_50px_rgba(8,35,30,0.15)]">
              <div className="flex items-end gap-2">
                <textarea ref={textareaRef} value={draft} onChange={(event) => setDraft(event.target.value.slice(0, 2000))} onKeyDown={handleKeyDown} rows={1} placeholder="まとまっていなくても大丈夫です…" aria-label="相談内容" className="max-h-36 min-h-12 flex-1 resize-none bg-transparent px-3 py-3 text-sm font-medium leading-6 outline-none placeholder:text-[var(--muted)]/65" />
                <button type="submit" disabled={!draft.trim() || loading} aria-label="相談を送信" className="grid size-12 shrink-0 place-items-center rounded-[18px] bg-[var(--lime)] text-[var(--ink)] transition hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"><Send className="size-4" /></button>
              </div>
              <div className="flex items-center justify-between px-3 pb-1 pt-1 text-[9px] font-bold text-[var(--muted)]">
                <span>Enterで送信 · Shift + Enterで改行</span><span>{draft.length}/2000</span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
