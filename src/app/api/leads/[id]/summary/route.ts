import { NextResponse } from "next/server";
import { generateLeadSummary } from "@/features/leads/ai";
import { getLead, setLeadSummary } from "@/features/leads/store";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const lead = getLead(id);
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const result = await generateLeadSummary(lead);
  const updated = setLeadSummary(id, result.summary, result.source);
  return NextResponse.json(updated);
}
