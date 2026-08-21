import { describe, expect, it } from "vitest";
import { runQuestPipeline } from "@/lib/ai/pipeline";

describe("personal / organizational classification", () => {
  it("TEST 2: a purely personal relationship issue is not a QUEST", async () => {
    delete process.env.AI_API_KEY;
    const result = await runQuestPipeline([{ role: "user", content: "彼女と喧嘩しました。" }]);
    expect(result.candidate.shouldCreateQuest).toBe(false);
    expect(result.candidate.title).toBeNull();
  });

  it("TEST 3: recurring onboarding confusion becomes an organizational QUEST", async () => {
    delete process.env.AI_API_KEY;
    const result = await runQuestPipeline([
      { role: "user", content: "新しくサークルに入った人が、毎回何をすればいいか分からない状態になっています。" },
    ]);
    expect(result.candidate.shouldCreateQuest).toBe(true);
    expect(result.candidate.category).toBe("onboarding");
    expect(result.candidate.title).toContain("役割を見つけやすい");
  });
});
