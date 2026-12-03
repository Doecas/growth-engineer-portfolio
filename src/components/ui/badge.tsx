import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "accent" | "warn";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium tracking-wide",
        tone === "neutral" &&
          "bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)]",
        tone === "accent" &&
          "bg-[var(--accent-soft)] text-[var(--accent)] border border-transparent",
        tone === "warn" &&
          "bg-[var(--warn-soft)] text-[var(--warn)] border border-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}
