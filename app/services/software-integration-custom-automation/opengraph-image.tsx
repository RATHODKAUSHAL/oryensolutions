import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "AI, Integration & Custom Automation – Oryen Solutions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: "Service",
    title: "AI, Integration & Custom Automation",
    subtitle: "Connect your business tools and automate manual work.",
  });
}
