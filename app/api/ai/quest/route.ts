import { NextResponse } from "next/server";
import { runQuestPipeline } from "@/lib/ai/pipeline";
import type { ConversationMessage } from "@/types/ai";

export const runtime = "nodejs";

function isConversationMessage(value: unknown): value is ConversationMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (message.role === "user" || message.role === "assistant") && typeof message.content === "string" && message.content.length > 0 && message.content.length <= 2000;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 12 || !body.messages.every(isConversationMessage)) {
      return NextResponse.json({ error: "入力内容を確認してください。" }, { status: 400 });
    }

    const result = await runQuestPipeline(body.messages);
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    // Never attach user content or provider details to the response or logs.
    return NextResponse.json(
      { error: "QUEST分析中に問題が発生しました。もう一度お試しください。" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
