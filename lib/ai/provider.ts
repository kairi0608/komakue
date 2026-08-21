import type { StructuralIssue } from "@/lib/ai/issue-extractor";
import type { QuestCandidate } from "@/types/quest";

export interface AIProviderInput {
  structuralIssue: StructuralIssue;
  deterministicCandidate: QuestCandidate;
}

export interface AIProvider {
  readonly mode: "demo" | "ai";
  generate(input: AIProviderInput): Promise<QuestCandidate>;
}

export class DemoAIProvider implements AIProvider {
  readonly mode = "demo" as const;

  async generate(input: AIProviderInput): Promise<QuestCandidate> {
    return structuredClone(input.deterministicCandidate);
  }
}

interface ResponsesAPIResult {
  output?: Array<{
    type?: string;
    content?: Array<{ type?: string; text?: string }>;
  }>;
}

export class OpenAIResponsesProvider implements AIProvider {
  readonly mode = "ai" as const;

  constructor(
    private readonly apiKey: string,
    private readonly model = process.env.AI_MODEL || "gpt-5.4",
    private readonly baseUrl = process.env.AI_API_BASE_URL || "https://api.openai.com/v1",
  ) {}

  async generate(input: AIProviderInput): Promise<QuestCandidate> {
    // Only a generalized structural issue crosses the provider boundary.
    // Raw or sanitized conversation text is deliberately never sent here.
    const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/responses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: this.model,
        store: false,
        instructions:
          "You turn generalized organizational structures into constructive Japanese QUESTs. Never add people, quotations, departments, dates, allegations, or facts. Preserve the provided category, difficulty, and structural meaning. Use invitational action language.",
        input: JSON.stringify({
          structuralIssue: input.structuralIssue.summary,
          category: input.structuralIssue.category,
          difficulty: input.structuralIssue.estimatedDifficulty,
          fallback: {
            title: input.deterministicCandidate.title,
            description: input.deterministicCandidate.description,
            suggestedActions: input.deterministicCandidate.suggestedActions,
          },
        }),
        text: {
          format: {
            type: "json_schema",
            name: "quest_candidate",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              properties: {
                shouldCreateQuest: { type: "boolean" },
                title: { type: ["string", "null"] },
                description: { type: ["string", "null"] },
                category: {
                  type: ["string", "null"],
                  enum: ["communication", "role", "workflow", "environment", "onboarding", "meeting", "culture", "tools", "other", null],
                },
                difficulty: { type: ["integer", "null"], minimum: 1, maximum: 5 },
                structuralIssue: { type: ["string", "null"] },
                suggestedActions: { type: "array", items: { type: "string" }, maxItems: 4 },
                confidence: { type: "number", minimum: 0, maximum: 1 },
              },
              required: ["shouldCreateQuest", "title", "description", "category", "difficulty", "structuralIssue", "suggestedActions", "confidence"],
            },
          },
        },
      }),
      signal: AbortSignal.timeout(18_000),
    });

    if (!response.ok) throw new Error("AI_PROVIDER_UNAVAILABLE");
    const data = (await response.json()) as ResponsesAPIResult;
    const outputText = data.output
      ?.flatMap((item) => item.content ?? [])
      .find((content) => content.type === "output_text")?.text;
    if (!outputText) throw new Error("AI_PROVIDER_INVALID_RESPONSE");

    try {
      return JSON.parse(outputText) as QuestCandidate;
    } catch {
      throw new Error("AI_PROVIDER_INVALID_RESPONSE");
    }
  }
}

export function getAIProvider(): AIProvider {
  const apiKey = process.env.AI_API_KEY?.trim();
  if (!apiKey) return new DemoAIProvider();
  return new OpenAIResponsesProvider(apiKey);
}
