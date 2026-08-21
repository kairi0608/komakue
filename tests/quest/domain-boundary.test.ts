import { describe, expect, it } from "vitest";
import { mockQuests } from "@/lib/mock/quests";
import { adminSummary } from "@/lib/mock/admin";

const forbiddenKeys = ["sourceUserId", "sourceSessionId", "speakerId", "originalText", "rawTranscript", "audioUrl", "originalMessageId"];

function collectKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => collectKeys(item, keys));
  else if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => {
      keys.add(key);
      collectKeys(item, keys);
    });
  }
  return keys;
}

describe("QUEST domain boundary", () => {
  it("TEST 5: Quest objects never contain source links or raw text", () => {
    const keys = collectKeys(mockQuests);
    forbiddenKeys.forEach((key) => expect(keys.has(key)).toBe(false));
  });

  it("TEST 6: admin data cannot reveal a speaker", () => {
    const keys = collectKeys(adminSummary);
    [...forbiddenKeys, "userId", "conversation", "speaker", "user"].forEach((key) => expect(keys.has(key)).toBe(false));
  });
});
