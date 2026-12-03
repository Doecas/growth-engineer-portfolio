export type LeadStatus = "new" | "reviewing" | "qualified" | "disqualified" | "won";

export type Lead = {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  notes: string;
  status: LeadStatus;
  score: number;
  summary: string;
  summarySource: "ai" | "fallback" | "none";
  createdAt: string;
  updatedAt: string;
};

export type LeadActivity = {
  id: string;
  leadId: string;
  type: string;
  message: string;
  createdAt: string;
};
