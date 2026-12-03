"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

type Variant = "a" | "b";
type Step = "landing" | "cta" | "intent";

type LocalEvent = {
  variant: Variant;
  step: Step;
  at: string;
};

const hypotheses = {
  a: "Clear product-led headline increases CTA clicks from cold traffic.",
  b: "Outcome-led headline with social-proof style framing increases signup intent.",
};

/** Simulated readout — not a real experiment. */
const simulated = {
  a: { visitors: 1000, cta: 180, intent: 42 },
  b: { visitors: 1000, cta: 210, intent: 55 },
};

export function ConversionLab({ initialVariant = "a" }: { initialVariant?: Variant }) {
  const [variant, setVariant] = useState<Variant>(initialVariant);
  const [step, setStep] = useState<Step>("landing");
  const [events, setEvents] = useState<LocalEvent[]>([]);

  function record(next: Step) {
    const event: LocalEvent = {
      variant,
      step: next,
      at: new Date().toISOString(),
    };
    setEvents((prev) => [...prev, event]);
    trackEvent("conversion_lab_step", { variant, step: next });
    setStep(next);
  }

  const localCounts = useMemo(() => {
    const subset = events.filter((e) => e.variant === variant);
    return {
      landing: subset.filter((e) => e.step === "landing").length,
      cta: subset.filter((e) => e.step === "cta").length,
      intent: subset.filter((e) => e.step === "intent").length,
    };
  }, [events, variant]);

  return (
    <div className="space-y-8">
      <DemoBanner>
        Simulated experiment results below. Session events are local to your browser
        for this demo.
      </DemoBanner>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={variant === "a" ? "default" : "secondary"}
          size="sm"
          onClick={() => {
            setVariant("a");
            setStep("landing");
          }}
        >
          Variant A
        </Button>
        <Button
          type="button"
          variant={variant === "b" ? "default" : "secondary"}
          size="sm"
          onClick={() => {
            setVariant("b");
            setStep("landing");
          }}
        >
          Variant B
        </Button>
        <Badge tone="neutral">Hypothesis: {hypotheses[variant]}</Badge>
      </div>

      <div
        className={
          variant === "a"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--background)] p-8"
            : "rounded-2xl border border-[var(--border)] bg-[var(--ink)] p-8 text-[var(--ink-foreground)]"
        }
      >
        {variant === "a" ? (
          <>
            <p className="text-sm text-[var(--accent)]">Product-led</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight">
              Automate lead qualification without losing human judgment.
            </h2>
            <p className="mt-3 max-w-xl text-[var(--muted)]">
              A lightweight system for capture, scoring, and review—built for teams that
              need clarity more than another dashboard.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-[var(--accent)]">Outcome-led</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight">
              Help your team respond to the right leads first.
            </h2>
            <p className="mt-3 max-w-xl text-[var(--ink-muted)]">
              Prioritize inbound interest with transparent scoring and AI summaries that
              stay useful when the model is offline.
            </p>
          </>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => {
              if (step === "landing") record("landing");
              record("cta");
            }}
          >
            Primary CTA
          </Button>
          <Button
            type="button"
            variant="secondary"
            className={variant === "b" ? "border-white/20 bg-transparent text-inherit" : undefined}
            onClick={() => record("intent")}
          >
            Start signup intent
          </Button>
        </div>
        <p className="mt-4 text-xs opacity-80">Current funnel step: {step}</p>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] p-4">
          <h3 className="font-semibold">Your session events</h3>
          <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
            <li>Landing marks: {localCounts.landing}</li>
            <li>CTA clicks: {localCounts.cta}</li>
            <li>Signup intent: {localCounts.intent}</li>
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="mb-2 flex items-center gap-2">
            <h3 className="font-semibold">Simulated experiment readout</h3>
            <Badge tone="warn">Simulated</Badge>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="text-[var(--muted)]">
              <tr>
                <th className="py-1">Variant</th>
                <th className="py-1">CTA</th>
                <th className="py-1">Intent</th>
              </tr>
            </thead>
            <tbody>
              {(["a", "b"] as Variant[]).map((v) => (
                <tr key={v} className="border-t border-[var(--border)]">
                  <td className="py-2 uppercase">{v}</td>
                  <td className="py-2">
                    {simulated[v].cta}/{simulated[v].visitors}
                  </td>
                  <td className="py-2">
                    {simulated[v].intent}/{simulated[v].visitors}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-[var(--muted)]">
            In a real deployment, we would run a powered test, check sample ratio
            mismatch, and ship the winner only after guardrail metrics hold.
          </p>
        </div>
      </section>

      <p className="text-sm text-[var(--muted)]">
        Related case study:{" "}
        <Link href="/projects/conversion-optimization-lab" className="text-[var(--accent)]">
          Conversion Optimization Lab
        </Link>
      </p>
    </div>
  );
}
