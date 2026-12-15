/**
 * Pricing model for the project cost calculator.
 *
 * All amounts are INR and calibrated to the ranges published in the blog post
 * "How Much Does Custom Software Development Cost in India? (2026 Guide)". If you change
 * prices here, update that post too so the site stays consistent.
 */

export type ProjectTypeId = "website" | "ecommerce" | "webapp" | "crm" | "saas" | "mobile" | "ai";
export type SizeId = "simple" | "standard" | "advanced";
export type DesignId = "template" | "custom" | "premium";
export type PlatformId = "android" | "cross" | "native";
export type UrgencyId = "flexible" | "standard" | "urgent";
export type Currency = "INR" | "USD";

type Range = [low: number, high: number];

export type ProjectType = {
  id: ProjectTypeId;
  label: string;
  hint: string;
  /** Cost of the simplest version of this project. */
  base: Range;
  /** Build time in weeks for the simplest version. */
  weeks: Range;
  /** What "simple / standard / advanced" means for this project type. */
  sizes: Record<SizeId, string>;
  /** Add-on features are smaller in scope on simpler project types. */
  featureScale: number;
};

export type Feature = {
  id: string;
  label: string;
  hint: string;
  cost: Range;
  weeks: number;
  /** Project types where this feature is offered (already included or irrelevant elsewhere). */
  appliesTo: readonly ProjectTypeId[];
};

const ALL: readonly ProjectTypeId[] = ["website", "ecommerce", "webapp", "crm", "saas", "mobile", "ai"];
const APPS: readonly ProjectTypeId[] = ["webapp", "crm", "saas", "mobile"];

export const projectTypes: readonly ProjectType[] = [
  {
    id: "website",
    label: "Business website",
    hint: "Company site, landing pages, blog",
    base: [40_000, 90_000],
    weeks: [2, 3],
    sizes: { simple: "Up to 5 pages", standard: "6–15 pages", advanced: "15+ pages, complex layouts" },
    featureScale: 0.5,
  },
  {
    id: "ecommerce",
    label: "E-commerce store",
    hint: "Online shop with cart and checkout",
    base: [1_50_000, 2_80_000],
    weeks: [4, 6],
    sizes: { simple: "Up to 50 products", standard: "50–500 products, filters", advanced: "Large catalogue, multi-vendor" },
    featureScale: 0.6,
  },
  {
    id: "webapp",
    label: "Custom web application",
    hint: "Portal, booking system, internal tool",
    base: [3_00_000, 5_50_000],
    weeks: [8, 11],
    sizes: { simple: "A few screens, one user type", standard: "10–25 screens, 2–3 user roles", advanced: "Many modules and workflows" },
    featureScale: 1,
  },
  {
    id: "crm",
    label: "CRM / ERP system",
    hint: "Leads, sales, inventory, operations",
    base: [4_00_000, 6_50_000],
    weeks: [8, 11],
    sizes: { simple: "Leads and follow-ups", standard: "Sales pipeline, tasks, reports", advanced: "Sales + operations + inventory" },
    featureScale: 0.9,
  },
  {
    id: "saas",
    label: "SaaS product (MVP)",
    hint: "Subscription software for customers",
    base: [7_00_000, 10_00_000],
    weeks: [12, 15],
    sizes: { simple: "One core workflow", standard: "Core workflow + team accounts", advanced: "Multiple modules, integrations" },
    featureScale: 0.9,
  },
  {
    id: "mobile",
    label: "Mobile app",
    hint: "Android and/or iOS app",
    base: [3_00_000, 5_50_000],
    weeks: [6, 9],
    sizes: { simple: "Catalogue, booking, information", standard: "Accounts, orders, tracking", advanced: "Marketplace, real-time, chat" },
    featureScale: 1,
  },
  {
    id: "ai",
    label: "AI automation",
    hint: "Chatbot, document AI, workflow automation",
    base: [1_00_000, 2_20_000],
    weeks: [2, 4],
    sizes: { simple: "One workflow", standard: "2–3 connected workflows", advanced: "AI agent across several tools" },
    featureScale: 0.6,
  },
];

export const sizeOptions: readonly { id: SizeId; label: string; costFactor: number; weekFactor: number }[] = [
  { id: "simple", label: "Simple", costFactor: 1, weekFactor: 1 },
  { id: "standard", label: "Standard", costFactor: 1.8, weekFactor: 1.4 },
  { id: "advanced", label: "Advanced", costFactor: 2.6, weekFactor: 1.9 },
];

export const features: readonly Feature[] = [
  { id: "login", label: "User accounts & roles", hint: "Sign-up, login, permissions", cost: [30_000, 60_000], weeks: 1, appliesTo: ["website", "ecommerce", ...APPS] },
  { id: "payments", label: "Online payments", hint: "Razorpay, Stripe, UPI, subscriptions", cost: [40_000, 80_000], weeks: 1, appliesTo: ["website", ...APPS] },
  { id: "admin", label: "Admin panel / CMS", hint: "Manage content, users and data", cost: [50_000, 1_00_000], weeks: 1, appliesTo: ["website", "mobile", "ai"] },
  { id: "integrations", label: "Third-party integrations", hint: "CRM, ERP, Tally, Zoho, WhatsApp, APIs", cost: [60_000, 1_50_000], weeks: 2, appliesTo: ALL },
  { id: "ai", label: "AI features", hint: "Chatbot, smart search, document reading", cost: [1_00_000, 2_50_000], weeks: 2, appliesTo: ["website", "ecommerce", ...APPS] },
  { id: "reports", label: "Reports & dashboards", hint: "Charts, exports, analytics", cost: [50_000, 1_20_000], weeks: 1, appliesTo: ["ecommerce", ...APPS, "ai"] },
  { id: "notifications", label: "Notifications", hint: "Email, SMS, WhatsApp, push", cost: [25_000, 60_000], weeks: 1, appliesTo: ALL },
  { id: "multilang", label: "Multiple languages", hint: "e.g. English, Hindi, Gujarati", cost: [30_000, 80_000], weeks: 1, appliesTo: ["website", "ecommerce", ...APPS] },
  { id: "migration", label: "Data migration", hint: "Move data from Excel or an old system", cost: [30_000, 1_00_000], weeks: 1, appliesTo: ["ecommerce", ...APPS, "ai"] },
];

export const designOptions: readonly { id: DesignId; label: string; hint: string; factor: number }[] = [
  { id: "template", label: "Clean & simple", hint: "Proven UI components, fastest", factor: 0.85 },
  { id: "custom", label: "Custom design", hint: "Designed around your brand", factor: 1 },
  { id: "premium", label: "Premium", hint: "Custom design system, animations", factor: 1.3 },
];

export const platformOptions: readonly { id: PlatformId; label: string; hint: string; factor: number }[] = [
  { id: "android", label: "Android only", hint: "Fastest way to launch in India", factor: 0.75 },
  { id: "cross", label: "Android + iOS", hint: "One cross-platform codebase", factor: 1 },
  { id: "native", label: "Separate native apps", hint: "Swift + Kotlin, highest cost", factor: 1.6 },
];

export const urgencyOptions: readonly { id: UrgencyId; label: string; hint: string; costFactor: number; weekFactor: number }[] = [
  { id: "flexible", label: "Flexible", hint: "No fixed deadline", costFactor: 1, weekFactor: 1 },
  { id: "standard", label: "Normal pace", hint: "Standard team, steady sprints", costFactor: 1, weekFactor: 1 },
  { id: "urgent", label: "ASAP", hint: "Larger team, faster launch", costFactor: 1.2, weekFactor: 0.8 },
];

export type Selection = {
  type: ProjectTypeId;
  size: SizeId;
  features: string[];
  design: DesignId;
  platform: PlatformId;
  urgency: UrgencyId;
};

export const defaultSelection: Selection = {
  type: "webapp",
  size: "standard",
  features: [],
  design: "custom",
  platform: "cross",
  urgency: "standard",
};

export type Estimate = {
  cost: Range;
  weeks: Range;
  /** Yearly maintenance, typically 15–20% of the build cost. */
  maintenance: Range;
};

export function featuresFor(type: ProjectTypeId) {
  return features.filter((feature) => feature.appliesTo.includes(type));
}

function find<T extends { id: string }>(list: readonly T[], id: string): T {
  return list.find((item) => item.id === id) ?? list[0];
}

/** Rounds to a figure that reads like a real quote: ₹5,000 steps under ₹1 lakh, ₹10,000 above. */
function roundInr(value: number) {
  const step = value < 1_00_000 ? 5_000 : 10_000;
  return Math.round(value / step) * step;
}

export function estimate(selection: Selection): Estimate {
  const type = find(projectTypes, selection.type);
  const size = find(sizeOptions, selection.size);
  const design = find(designOptions, selection.design);
  const urgency = find(urgencyOptions, selection.urgency);
  const platformFactor = selection.type === "mobile" ? find(platformOptions, selection.platform).factor : 1;

  const chosen = featuresFor(selection.type).filter((feature) => selection.features.includes(feature.id));
  const featureLow = chosen.reduce((sum, feature) => sum + feature.cost[0], 0) * type.featureScale;
  const featureHigh = chosen.reduce((sum, feature) => sum + feature.cost[1], 0) * type.featureScale;
  const featureWeeks = chosen.reduce((sum, feature) => sum + feature.weeks, 0) * type.featureScale;

  const multiplier = design.factor * platformFactor * urgency.costFactor;
  const low = roundInr((type.base[0] * size.costFactor + featureLow) * multiplier);
  const high = roundInr((type.base[1] * size.costFactor + featureHigh) * multiplier);

  // Features partly overlap in time, so only about half their weeks extend the schedule.
  const weeksLow = Math.max(1, Math.round((type.weeks[0] * size.weekFactor + featureWeeks * 0.5) * urgency.weekFactor));
  const weeksHigh = Math.max(weeksLow + 1, Math.round((type.weeks[1] * size.weekFactor + featureWeeks * 0.6) * urgency.weekFactor));

  return {
    cost: [low, high],
    weeks: [weeksLow, weeksHigh],
    maintenance: [roundInr(low * 0.15), roundInr(high * 0.2)],
  };
}

/** INR per USD, matching the conversions used in the cost guide. */
export const INR_PER_USD = 85;

export function formatMoney(inr: number, currency: Currency) {
  if (currency === "USD") {
    const usd = Math.round(inr / INR_PER_USD / 100) * 100;
    return `$${usd.toLocaleString("en-US")}`;
  }
  if (inr >= 1_00_000) {
    const lakh = inr / 1_00_000;
    return `₹${lakh >= 10 ? Math.round(lakh) : Math.round(lakh * 10) / 10} lakh`;
  }
  return `₹${inr.toLocaleString("en-IN")}`;
}

export function formatRange([low, high]: Range, currency: Currency) {
  return `${formatMoney(low, currency)} – ${formatMoney(high, currency)}`;
}
