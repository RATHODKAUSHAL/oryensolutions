import { blogPostMap, blogPosts } from "@/lib/blog";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Oryen Solutions blog article";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPostMap[slug];

  return renderOgCard({ eyebrow: post?.category ?? "Blog", title: post?.title ?? "Oryen Solutions Blog" });
}
