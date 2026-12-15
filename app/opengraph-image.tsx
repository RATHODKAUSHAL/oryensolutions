import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Oryen Solutions – custom software, web, mobile and AI automation";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: "Software development company",
    title: "Custom Software, Web & Mobile Apps and AI Automation",
    subtitle: "Websites, SaaS products, CRMs and AI workflows for startups and growing businesses.",
  });
}
