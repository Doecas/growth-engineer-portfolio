"use client";

import { useMemo, useState } from "react";
import {
  attributionByCampaign,
  conversionRate,
  filterEvents,
  funnelCounts,
} from "@/features/analytics/aggregate";
import { demoEvents, metricDefinitions } from "@/features/analytics/data";
import { DemoBanner } from "@/components/layout/DemoBanner";

export function GrowthDashboard() {
  const [segment, setSegment] = useState<"all" | "smb" | "midmarket" | "enterprise">(
    "all",
  );
  const [campaign, setCampaign] = useState<
    "all" | "organic" | "paid_search" | "newsletter" | "partner"
  >("all");

  const events = useMemo(
    () => filterEvents(demoEvents, { segment, campaign }),
    [segment, campaign],
  );
  const funnel = funnelCounts(events);
  const attribution = attributionByCampaign(events);
  const activationRate = conversionRate(funnel[1]?.count ?? 0, funnel[2]?.count ?? 0);
  const retentionRate = conversionRate(funnel[2]?.count ?? 0, funnel[3]?.count ?? 0);

  return (
    <div className="space-y-8">
      <DemoBanner>
        Demonstration data only. Charts use synthetic events—not production analytics.
      </DemoBanner>

      <div className="flex flex-wrap gap-3">
        <label className="text-sm">
          Segment{" "}
          <select
            className="ml-2 h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-2"
            value={segment}
            onChange={(e) => setSegment(e.target.value as typeof segment)}
          >
            <option value="all">All</option>
            <option value="smb">SMB</option>
            <option value="midmarket">Mid-market</option>
            <option value="enterprise">Enterprise</option>
          </select>
        </label>
        <label className="text-sm">
          Campaign{" "}
          <select
            className="ml-2 h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-2"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value as typeof campaign)}
          >
            <option value="all">All</option>
            <option value="organic">Organic</option>
            <option value="paid_search">Paid search</option>
            <option value="newsletter">Newsletter</option>
            <option value="partner">Partner</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Events in view" value={String(events.length)} />
        <MetricCard label="Activation rate" value={`${activationRate}%`} />
        <MetricCard label="D7 retention (from activated)" value={`${retentionRate}%`} />
      </div>

      <section>
        <h2 className="font-semibold">Funnel</h2>
        <ul className="mt-4 space-y-3">
          {funnel.map((step, index) => {
            const prev = index === 0 ? step.count : funnel[index - 1].count;
            const rate = conversionRate(prev, step.count);
            const width = Math.max(8, Math.round((step.count / (funnel[0].count || 1)) * 100));
            return (
              <li key={step.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{step.name.replaceAll("_", " ")}</span>
                  <span className="text-[var(--muted)]">
                    {step.count} · {index === 0 ? "100%" : `${rate}% step`}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[var(--surface)]">
                  <div
                    className="h-3 rounded-full bg-[var(--accent)] transition-all"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="font-semibold">Campaign attribution</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="text-[var(--muted)]">
              <tr>
                <th className="py-2 font-medium">Campaign</th>
                <th className="py-2 font-medium">Started</th>
                <th className="py-2 font-medium">Purchases</th>
                <th className="py-2 font-medium">Conv.</th>
              </tr>
            </thead>
            <tbody>
              {attribution.map((row) => (
                <tr key={row.campaign} className="border-t border-[var(--border)]">
                  <td className="py-2">{row.campaign}</td>
                  <td className="py-2">{row.started}</td>
                  <td className="py-2">{row.purchased}</td>
                  <td className="py-2">{row.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-semibold">Metric definitions</h2>
        <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
          {metricDefinitions.map((m) => (
            <li key={m.name}>
              <span className="font-medium text-[var(--foreground)]">{m.name}: </span>
              {m.definition}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Decision note: a drop between signup completed and activated would trigger
          onboarding UX work and instrumentation checks before changing acquisition spend.
        </p>
      </section>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] p-4">
      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">{label}</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-3xl">{value}</p>
    </div>
  );
}
