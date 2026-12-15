import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Software development cost calculator – Oryen Solutions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: "Free tool",
    title: "How much will your software cost to build?",
    subtitle: "Instant cost and timeline estimate for websites, apps, CRMs, SaaS and AI automation.",
  });
}
