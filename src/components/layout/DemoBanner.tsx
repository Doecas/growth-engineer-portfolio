import { Badge } from "@/components/ui/badge";

export function DemoBanner({
  children = "Demonstration — sample data and prototypes. Not real client results.",
}: {
  children?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-[var(--warn)]/30 bg-[var(--warn-soft)] px-4 py-3 text-sm text-[var(--warn)]">
      <Badge tone="warn">Demonstration</Badge>
      <p>{children}</p>
    </div>
  );
}
