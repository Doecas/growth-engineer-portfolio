import { NextResponse } from "next/server";
import { z } from "zod";
import { getLead, updateLeadStatus } from "@/features/leads/store";

const patchSchema = z.object({
  status: z.enum(["new", "reviewing", "qualified", "disqualified", "won"]),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const lead = getLead(id);
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(lead);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    const json = await request.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const lead = updateLeadStatus(id, parsed.data.status);
    if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(lead);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
