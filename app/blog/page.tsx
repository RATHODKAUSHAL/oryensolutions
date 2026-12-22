import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPath, blogPosts, formatDate, readingMinutes } from "@/lib/blog";
import { absoluteUrl, breadcrumbList, buildMetadata, routes, webPageSchema } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { BrandGradient, GlowCard, Reveal } from "@/components/ui/brand";

// Intentionally not linked from the navbar or footer; discovered via sitemap.xml and internal links.

const description =
  "Practical guides on software development cost, AI automation, AI agents, SaaS MVPs, CRMs and outsourcing to India, from the oryensolutions team.";

export const metadata: Metadata = buildMetadata({
  title: "Blog: Software, AI Automation & SaaS Guides",
  description,
  path: routes.blog,
  keywords: ["oryensolutions blog", "software development blog", "app development cost guides", "outsourcing to India guide", "AI automation guides", "SaaS development guide"],
});

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: "Blog", path: routes.blog },
          ]),
          webPageSchema({ name: "oryensolutions Blog", description, path: routes.blog, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: blogPosts.map((post, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(blogPath(post.slug)),
              name: post.title,
            })),
          },
        ]}
      />
      <Navbar />

      <PageHero
        breadcrumb="Blog"
        eyebrow="Insights & guides"
        title={
          <>
            Practical guides for <BrandGradient>building better software</BrandGradient>
          </>
        }
        description={description}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 3) * 0.08} distance={30}>
            <GlowCard className="h-full p-0">
            <Link href={blogPath(post.slug)} className="group flex h-full flex-col p-7">
              <Badge variant="secondary" className="bg-sky-50 font-bold uppercase tracking-[0.12em] text-[var(--primary)]">{post.category}</Badge>
              <h2 className="mt-3 text-xl font-bold leading-snug text-[var(--navy)] group-hover:text-[var(--primary)]">{post.title}</h2>
              <p className="mt-3 flex-1 text-[15px] leading-7 text-[var(--text-body)]">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <span>
                  {formatDate(post.publishedAt)} · {readingMinutes(post)} min read
                </span>
                <ArrowRightIcon className="h-4 w-4 text-[var(--primary)] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
            </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
