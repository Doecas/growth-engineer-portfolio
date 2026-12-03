import type { ProductEvent } from "@/features/analytics/data";

export type Filters = {
  segment?: ProductEvent["segment"] | "all";
  campaign?: ProductEvent["campaign"] | "all";
};

export function filterEvents(events: ProductEvent[], filters: Filters) {
  return events.filter((e) => {
    if (filters.segment && filters.segment !== "all" && e.segment !== filters.segment) {
      return false;
    }
    if (filters.campaign && filters.campaign !== "all" && e.campaign !== filters.campaign) {
      return false;
    }
    return true;
  });
}

export function funnelCounts(events: ProductEvent[]) {
  const steps: ProductEvent["name"][] = [
    "signup_started",
    "signup_completed",
    "activated",
    "retained_d7",
    "purchase",
  ];
  return steps.map((name) => ({
    name,
    count: events.filter((e) => e.name === name).length,
  }));
}

export function conversionRate(from: number, to: number) {
  if (from <= 0) return 0;
  return Math.round((to / from) * 1000) / 10;
}

export function attributionByCampaign(events: ProductEvent[]) {
  const campaigns: ProductEvent["campaign"][] = [
    "organic",
    "paid_search",
    "newsletter",
    "partner",
  ];
  return campaigns.map((campaign) => {
    const subset = events.filter((e) => e.campaign === campaign);
    const started = subset.filter((e) => e.name === "signup_started").length;
    const purchased = subset.filter((e) => e.name === "purchase").length;
    return {
      campaign,
      started,
      purchased,
      rate: conversionRate(started, purchased),
    };
  });
}
