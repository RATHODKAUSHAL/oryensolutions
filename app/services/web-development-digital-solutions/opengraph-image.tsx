import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Web, Mobile & SaaS Development – Oryen Solutions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: "Service",
    title: "Web, Mobile & SaaS Development",
    subtitle: "Custom web apps, mobile apps, CRMs and SaaS products.",
  });
}
