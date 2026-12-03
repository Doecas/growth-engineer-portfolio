export type ScoreInput = {
  company: string;
  source: string;
  notes: string;
  email: string;
};

/** Transparent scoring rules for the lead intelligence demo. */
export function scoreLead(input: ScoreInput): number {
  let score = 40;

  if (input.company.trim().length >= 2) score += 15;
  if (/\.(com|io|co|ai)$/i.test(input.email.split("@")[1] ?? "")) score += 10;

  const sourceBoost: Record<string, number> = {
    referral: 25,
    inbound: 20,
    event: 15,
    outbound: 10,
    other: 5,
  };
  score += sourceBoost[input.source] ?? 5;

  const notes = input.notes.toLowerCase();
  if (notes.includes("budget")) score += 10;
  if (notes.includes("urgent") || notes.includes("asap")) score += 8;
  if (notes.includes("student") || notes.includes("homework")) score -= 20;

  return Math.max(0, Math.min(100, score));
}

export function scoreBand(score: number): "high" | "medium" | "low" {
  if (score >= 75) return "high";
  if (score >= 50) return "medium";
  return "low";
}

export function fallbackSummary(input: ScoreInput & { name: string; score: number }) {
  const band = scoreBand(input.score);
  return `Manual summary for ${input.name} at ${input.company || "unknown company"}. Source: ${input.source}. Priority band: ${band} (score ${input.score}). Notes: ${input.notes || "None provided."} AI summary unavailable—review manually.`;
}
