import { NextResponse } from "next/server";
import { z } from "zod";
import { createLead, listLeads } from "@/features/leads/store";

const createSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  company: z.string().trim().max(160).default(""),
  source: z.enum(["inbound", "referral", "event", "outbound", "other"]),
  notes: z.string().trim().max(2000).default(""),
});

export async function GET() {
  return NextResponse.json(listLeads());
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = createSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid lead payload", details: parsed.error.flatten() },
        { status: 400 },
      );
    }
    const lead = createLead(parsed.data);
    return NextResponse.json(lead, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
