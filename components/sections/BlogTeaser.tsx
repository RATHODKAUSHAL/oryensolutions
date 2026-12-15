import Link from "next/link";

import { SectionHeading } from "@/components/sections/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPath, readingMinutes, type BlogPost } from "@/lib/blog";
import { routes } from "@/lib/site";

type BlogTeaserProps = {
  posts: BlogPost[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

/** A row of blog post cards. Internal links like these tell search engines the guides matter. */
export function BlogTeaser({
  posts,
  eyebrow = "Guides & insights",
  title = "Plan your project with confidence",
  description = "Straight answers on cost, timelines and choosing the right approach, from the team that builds the software.",
  className = "bg-white",
}: BlogTeaserProps) {
  if (posts.length === 0) return null;

  return (
    <section className={`py-20 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={blogPath(post.slug)}
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_24px_50px_rgba(2,16,36,0.08)]"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--primary)]">{post.category}</p>
              <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--navy)] group-hover:text-[var(--primary)]">{post.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-7 text-[var(--text-body)]">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <span>{readingMinutes(post)} min read</span>
                <ArrowRightIcon className="h-4 w-4 text-[var(--primary)] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href={routes.blog} className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
            Browse all guides
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
