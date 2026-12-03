import { fallbackSummary } from "@/features/leads/scoring";
import type { Lead } from "@/features/leads/types";

export async function generateLeadSummary(lead: Lead): Promise<{
  summary: string;
  source: "ai" | "fallback";
}> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return {
      summary: fallbackSummary(lead),
      source: "fallback",
    };
  }

  const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "You summarize B2B leads for a human reviewer. Be concise (3-5 sentences). Do not invent facts. Flag missing info.",
          },
          {
            role: "user",
            content: JSON.stringify({
              name: lead.name,
              email: lead.email,
              company: lead.company,
              source: lead.source,
              notes: lead.notes,
              score: lead.score,
            }),
          },
        ],
      }),
    });

    if (!res.ok) {
      console.error("AI summary failed", await res.text());
      return { summary: fallbackSummary(lead), source: "fallback" };
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return { summary: fallbackSummary(lead), source: "fallback" };
    }
    return { summary: content, source: "ai" };
  } catch (error) {
    console.error(error);
    return { summary: fallbackSummary(lead), source: "fallback" };
  }
}
