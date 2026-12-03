"use client";

import { useMemo, useState, useTransition } from "react";
import type { Lead, LeadStatus } from "@/features/leads/types";
import { scoreBand } from "@/features/leads/scoring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  initialLeads: Lead[];
};

export function LeadIntelligenceApp({ initialLeads }: Props) {
  const [leads, setLeads] = useState(initialLeads);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");
  const [selectedId, setSelectedId] = useState(initialLeads[0]?.id ?? "");
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    source: "inbound",
    notes: "",
  });

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      const q = query.toLowerCase();
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q)
      );
    });
  }, [leads, query, statusFilter]);

  const selected = leads.find((l) => l.id === selectedId) ?? filtered[0];

  async function createLead(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        setError("Could not create lead. Check validation and try again.");
        return;
      }
      const lead = (await res.json()) as Lead;
      setLeads((prev) => [lead, ...prev]);
      setSelectedId(lead.id);
      setForm({ name: "", email: "", company: "", source: "inbound", notes: "" });
    });
  }

  async function updateStatus(status: LeadStatus) {
    if (!selected) return;
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/leads/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setError("Failed to update status.");
        return;
      }
      const lead = (await res.json()) as Lead;
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? lead : l)));
    });
  }

  async function refreshSummary() {
    if (!selected) return;
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/leads/${selected.id}/summary`, { method: "POST" });
      if (!res.ok) {
        setError("Summary refresh failed; fallback should still apply on retry.");
        return;
      }
      const lead = (await res.json()) as Lead;
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? lead : l)));
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <form onSubmit={createLead} className="space-y-3 rounded-xl border border-[var(--border)] p-4">
          <h2 className="font-semibold">Capture lead</h2>
          <div>
            <Label htmlFor="lead-name">Name</Label>
            <Input
              id="lead-name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <Label htmlFor="lead-email">Email</Label>
            <Input
              id="lead-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div>
            <Label htmlFor="lead-company">Company</Label>
            <Input
              id="lead-company"
              value={form.company}
              onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
            />
          </div>
          <div>
            <Label htmlFor="lead-source">Source</Label>
            <select
              id="lead-source"
              className="flex h-11 w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
              value={form.source}
              onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
            >
              <option value="inbound">Inbound</option>
              <option value="referral">Referral</option>
              <option value="event">Event</option>
              <option value="outbound">Outbound</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <Label htmlFor="lead-notes">Notes</Label>
            <Textarea
              id="lead-notes"
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Add lead"}
          </Button>
        </form>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Input
              placeholder="Search leads"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search leads"
            />
            <select
              className="h-11 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "all")}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="reviewing">Reviewing</option>
              <option value="qualified">Qualified</option>
              <option value="disqualified">Disqualified</option>
              <option value="won">Won</option>
            </select>
          </div>
          <ul className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
            {filtered.length === 0 ? (
              <li className="p-4 text-sm text-[var(--muted)]">No leads match.</li>
            ) : (
              filtered.map((lead) => (
                <li key={lead.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(lead.id)}
                    className="flex w-full flex-col items-start gap-1 px-4 py-3 text-left hover:bg-[var(--surface)]"
                  >
                    <span className="font-medium">{lead.name}</span>
                    <span className="text-xs text-[var(--muted)]">
                      {lead.company || "No company"} · score {lead.score} (
                      {scoreBand(lead.score)})
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] p-5">
        {error ? (
          <p className="mb-4 rounded-md bg-[var(--warn-soft)] px-3 py-2 text-sm text-[var(--warn)]">
            {error}
          </p>
        ) : null}
        {!selected ? (
          <p className="text-sm text-[var(--muted)]">Select or create a lead.</p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">
                {selected.name}
              </h2>
              <Badge>{selected.status}</Badge>
              <Badge tone="accent">Score {selected.score}</Badge>
              <Badge tone={selected.summarySource === "ai" ? "accent" : "warn"}>
                Summary: {selected.summarySource}
              </Badge>
            </div>
            <p className="text-sm text-[var(--muted)]">
              {selected.email} · {selected.company} · source {selected.source}
            </p>
            <div>
              <h3 className="text-sm font-semibold">Qualification summary</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--muted)]">
                {selected.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["new", "reviewing", "qualified", "disqualified", "won"] as LeadStatus[]).map(
                (status) => (
                  <Button
                    key={status}
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={pending}
                    onClick={() => updateStatus(status)}
                  >
                    {status}
                  </Button>
                ),
              )}
              <Button type="button" size="sm" disabled={pending} onClick={refreshSummary}>
                Refresh AI / fallback summary
              </Button>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Useful without AI: scoring and pipeline remain available when the model
              provider is offline. AI text is always labeled for human review.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
