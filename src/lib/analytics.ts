type EventProps = Record<string, string | number | boolean | null | undefined>;

export function trackEvent(name: string, properties?: EventProps) {
  if (typeof window === "undefined") return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics:noop]", name, properties);
    }
    return;
  }

  // PostHog is loaded only when a key is present. Avoid hard dependency at build time.
  const w = window as Window & {
    posthog?: { capture: (event: string, props?: EventProps) => void };
  };
  w.posthog?.capture(name, properties);
}
