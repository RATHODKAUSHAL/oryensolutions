import { landingPageMap, landingPages } from "@/lib/landing-pages";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Oryen Solutions service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = landingPageMap[slug];

  return renderOgCard({ eyebrow: "Service", title: page?.title ?? "Oryen Solutions Services" });
}
