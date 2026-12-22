import Link from "next/link";

import { GlowCard, Reveal } from "@/components/ui/brand";

import { SectionHeading } from "@/components/sections/SectionHeading";
import {
  ArrowRightIcon,
  BuildingIcon,
  CalculatorIcon,
  ClockIcon,
  CodeIcon,
  LayersIcon,
  MobileIcon,
  SparklesIcon,
} from "@/components/ui/icons";
import { blogPath, readingMinutes, type BlogPost } from "@/lib/blog";
import { routes } from "@/lib/site";

type BlogTeaserProps = {
  posts: BlogPost[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

/** Cover art per category: a gradient, a pattern and an icon, so guide cards don't look like service cards. */
const covers: Record<string, { bg: string; icon: typeof CodeIcon }> = {
  "Pricing & Planning": { bg: "from-[#003a63] via-[#0063a0] to-[#0ea5e9]", icon: CalculatorIcon },
  Mobile: { bg: "from-[#020b1a] via-[#0b3b66] to-[#0284c7]", icon: MobileIcon },
  "AI & Automation": { bg: "from-[#0b1f4d] via-[#1d4ed8] to-[#38bdf8]", icon: SparklesIcon },
  "Business Software": { bg: "from-[#042f4b] via-[#0369a1] to-[#22d3ee]", icon: BuildingIcon },
  "SaaS & Product": { bg: "from-[#0c2a4d] via-[#0077b6] to-[#7dd3fc]", icon: LayersIcon },
};
const fallbackCover = { bg: "from-[#020b1a] via-[#0077b6] to-[#38bdf8]", icon: CodeIcon };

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
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.1} distance={30}>
            <GlowCard className="h-full overflow-hidden p-0">
            <Link href={blogPath(post.slug)} className="group flex h-full flex-col">
              <CardCover category={post.category} minutes={readingMinutes(post)} />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold leading-snug text-[var(--navy)] group-hover:text-[var(--primary)]">{post.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-[var(--text-body)]">{post.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                  Read the guide
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            </GlowCard>
            </Reveal>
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

function CardCover({ category, minutes }: { category: string; minutes: number }) {
  const cover = covers[category] ?? fallbackCover;
  const Icon = cover.icon;
  return (
    <div className={`relative isolate h-40 overflow-hidden bg-gradient-to-br ${cover.bg}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:linear-gradient(to_bottom_left,black,transparent_80%)]"
      />
      <div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
      <Icon
        aria-hidden="true"
        className="absolute -bottom-6 -right-4 h-36 w-36 text-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
      />
      <div className="flex h-full flex-col justify-between p-6">
        <span className="inline-flex w-fit items-center rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {category}
        </span>
        <span className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0077b6] shadow-[0_10px_24px_rgba(2,11,26,0.25)]">
            <Icon className="h-5 w-5" />
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-50">
            <ClockIcon className="h-4 w-4" />
            {minutes} min read
          </span>
        </span>
      </div>
    </div>
  );
}
