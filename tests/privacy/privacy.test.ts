import { describe, expect, it } from "vitest";
import { transformPrivacy } from "@/lib/ai/privacy";
import { runQuestPipeline } from "@/lib/ai/pipeline";

describe("Privacy Transformation Layer", () => {
  it("TEST 1: names, department, title, and exact time do not survive", () => {
    const result = transformPrivacy("営業部の田中です。佐藤部長が毎週金曜17時に資料を送ってきて私が毎回残業しています。");
    expect(result.safeForProcessing).toBe(true);
    for (const forbidden of ["田中", "佐藤", "営業部", "部長", "毎週金曜17時"]) {
      expect(result.sanitizedText).not.toContain(forbidden);
    }
  });

  it("TEST 4: generated output adds no people or source wording", async () => {
    delete process.env.AI_API_KEY;
    const result = await runQuestPipeline([
      { role: "user", content: "営業部の田中です。佐藤部長が毎週金曜17時に資料を送ってきて、私が毎回残業して修正しています。" },
    ]);
    const output = JSON.stringify(result.candidate);
    expect(output).not.toMatch(/田中|佐藤|営業部|部長|毎週金曜17時/);
    expect(output).not.toMatch(/[一-龯々]{1,5}(さん|氏|部長|課長)/);
    expect(result.candidate.title).toBe("締切直前の修正作業が、一部のメンバーへ集中しない運用を作ろう");
  });
});
