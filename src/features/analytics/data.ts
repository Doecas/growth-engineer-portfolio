export type ProductEvent = {
  id: string;
  userId: string;
  name: "signup_started" | "signup_completed" | "activated" | "retained_d7" | "purchase";
  campaign: "organic" | "paid_search" | "newsletter" | "partner";
  segment: "smb" | "midmarket" | "enterprise";
  ts: string;
};

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

/** Labeled synthetic demonstration events — not real product traffic. */
export const demoEvents: ProductEvent[] = [
  ...Array.from({ length: 120 }, (_, i) => ({
    id: `e_ss_${i}`,
    userId: `u_${i % 80}`,
    name: "signup_started" as const,
    campaign: (["organic", "paid_search", "newsletter", "partner"] as const)[i % 4],
    segment: (["smb", "midmarket", "enterprise"] as const)[i % 3],
    ts: daysAgo(i % 28),
  })),
  ...Array.from({ length: 72 }, (_, i) => ({
    id: `e_sc_${i}`,
    userId: `u_${i % 80}`,
    name: "signup_completed" as const,
    campaign: (["organic", "paid_search", "newsletter", "partner"] as const)[i % 4],
    segment: (["smb", "midmarket", "enterprise"] as const)[i % 3],
    ts: daysAgo(i % 28),
  })),
  ...Array.from({ length: 40 }, (_, i) => ({
    id: `e_act_${i}`,
    userId: `u_${i % 80}`,
    name: "activated" as const,
    campaign: (["organic", "paid_search", "newsletter", "partner"] as const)[i % 4],
    segment: (["smb", "midmarket", "enterprise"] as const)[i % 3],
    ts: daysAgo(i % 28),
  })),
  ...Array.from({ length: 22 }, (_, i) => ({
    id: `e_ret_${i}`,
    userId: `u_${i % 80}`,
    name: "retained_d7" as const,
    campaign: (["organic", "paid_search", "newsletter", "partner"] as const)[i % 4],
    segment: (["smb", "midmarket", "enterprise"] as const)[i % 3],
    ts: daysAgo(i % 28),
  })),
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `e_pur_${i}`,
    userId: `u_${i % 80}`,
    name: "purchase" as const,
    campaign: (["organic", "paid_search", "newsletter", "partner"] as const)[i % 4],
    segment: (["smb", "midmarket", "enterprise"] as const)[i % 3],
    ts: daysAgo(i % 28),
  })),
];

export const metricDefinitions = [
  {
    name: "Signup started",
    definition: "User began the registration form.",
  },
  {
    name: "Signup completed",
    definition: "User successfully created an account.",
  },
  {
    name: "Activated",
    definition: "User completed the core aha action within 24h of signup.",
  },
  {
    name: "Retained D7",
    definition: "User returned and performed a key action on day 7.",
  },
  {
    name: "Purchase",
    definition: "User completed a paid conversion event.",
  },
] as const;
