import type { Lead, LeadActivity } from "@/features/leads/types";
import { fallbackSummary, scoreLead } from "@/features/leads/scoring";

const g = globalThis as typeof globalThis & {
  __leadStore?: { leads: Lead[]; activities: LeadActivity[] };
};

function store() {
  if (!g.__leadStore) {
    const now = new Date().toISOString();
    const seed: Lead = {
      id: "lead_demo_1",
      name: "Alex Rivera",
      email: "alex@example.com",
      company: "Northwind Labs",
      source: "inbound",
      notes: "Interested in automation for inbound qualification. Mentions budget review next quarter.",
      status: "reviewing",
      score: 0,
      summary: "",
      summarySource: "none",
      createdAt: now,
      updatedAt: now,
    };
    seed.score = scoreLead(seed);
    seed.summary = fallbackSummary({ ...seed, score: seed.score });
    seed.summarySource = "fallback";
    g.__leadStore = {
      leads: [seed],
      activities: [
        {
          id: "act_1",
          leadId: seed.id,
          type: "created",
          message: "Seed demonstration lead created.",
          createdAt: now,
        },
      ],
    };
  }
  return g.__leadStore;
}

export function listLeads() {
  return [...store().leads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getLead(id: string) {
  return store().leads.find((l) => l.id === id);
}

export function listActivities(leadId?: string) {
  const items = store().activities;
  return leadId ? items.filter((a) => a.leadId === leadId) : items;
}

export function createLead(input: {
  name: string;
  email: string;
  company: string;
  source: string;
  notes: string;
}) {
  const now = new Date().toISOString();
  const score = scoreLead(input);
  const lead: Lead = {
    id: `lead_${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    status: "new",
    score,
    summary: fallbackSummary({ ...input, score }),
    summarySource: "fallback",
    createdAt: now,
    updatedAt: now,
  };
  store().leads.unshift(lead);
  store().activities.unshift({
    id: `act_${crypto.randomUUID().slice(0, 8)}`,
    leadId: lead.id,
    type: "created",
    message: "Lead captured.",
    createdAt: now,
  });
  return lead;
}

export function updateLeadStatus(id: string, status: Lead["status"]) {
  const lead = getLead(id);
  if (!lead) return null;
  lead.status = status;
  lead.updatedAt = new Date().toISOString();
  store().activities.unshift({
    id: `act_${crypto.randomUUID().slice(0, 8)}`,
    leadId: id,
    type: "status",
    message: `Status changed to ${status}.`,
    createdAt: lead.updatedAt,
  });
  return lead;
}

export function setLeadSummary(
  id: string,
  summary: string,
  summarySource: Lead["summarySource"],
) {
  const lead = getLead(id);
  if (!lead) return null;
  lead.summary = summary;
  lead.summarySource = summarySource;
  lead.updatedAt = new Date().toISOString();
  store().activities.unshift({
    id: `act_${crypto.randomUUID().slice(0, 8)}`,
    leadId: id,
    type: "summary",
    message: `Summary updated (${summarySource}).`,
    createdAt: lead.updatedAt,
  });
  return lead;
}
