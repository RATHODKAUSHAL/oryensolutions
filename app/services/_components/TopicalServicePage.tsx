import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { BrandGradient, DotBackdrop, GlowCard, GlowLink, Reveal } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { postsRelatedTo } from "@/lib/blog";
import { landingPages, type LandingPage } from "@/lib/landing-pages";
import {
  breadcrumbList,
  faqSchema,
  routes,
  serviceSchema,
  webPageSchema,
} from "@/lib/site";

type TopicalServicePageProps = {
  page: LandingPage;
};

function pagePath(slug: string) {
  return `/services/${slug}`;
}

/** Readable link text for a related service: its page title, falling back to the slug. */
function landingPageTitle(slug: string) {
  return (
    landingPages.find((item) => item.slug === slug)?.title ??
    slug
      .split("-")
      .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
      .join(" ")
  );
}

export function TopicalServicePage({ page }: TopicalServicePageProps) {
  const currentPath = pagePath(page.slug);

  return (
    <main className="min-h-screen bg-white text-[#021024]">
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: "Services", path: routes.services },
            { name: page.title, path: currentPath },
          ]),
          webPageSchema({
            name: page.title,
            description: page.metaDescription,
            path: currentPath,
          }),
          serviceSchema({
            name: page.title,
            description: page.metaDescription,
            path: currentPath,
            serviceType: page.shortTitle,
            keywords: page.keywords,
          }),
          faqSchema(page.faqs),
        ]}
      />
      <Navbar />

      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.title}
        description={page.heroSummary}
        breadcrumb={page.shortTitle}
        primaryCta={{ label: "Book a free consultation", href: routes.contact }}
        secondaryCta={{ label: "Estimate your cost", href: routes.costCalculator }}
        chips={page.industries.slice(0, 4)}
        aside={
          <GlowCard className="p-7 shadow-[0_30px_60px_rgba(0,119,182,0.12)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">What you get</p>
            <ul className="mt-5 space-y-3">
              {page.deliverables.slice(0, 5).map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-slate-700">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100">
                    <CheckIcon className="h-3.5 w-3.5 text-[var(--primary)]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </GlowCard>
        }
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <Reveal className="space-y-5" distance={24}>
            {page.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-lg leading-8 text-slate-700">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.1} distance={30}>
            <GlowCard className="bg-gradient-to-br from-sky-50 to-white p-7">
              <h2 className="text-2xl font-bold text-[var(--text-heading)]">Quick answers</h2>
              <div className="mt-5 space-y-4">
                {page.snippetAnswers.map((item) => (
                  <article key={item.question} className="rounded-2xl border border-sky-100 bg-white p-4">
                    <h3 className="text-base font-semibold text-[var(--text-heading)]">{item.question}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
                  </article>
                ))}
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Deliverables"
            title={
              <>
                What this service <BrandGradient>includes</BrandGradient>
              </>
            }
            description="Everything we plan, build and hand over to you."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {page.deliverables.map((item, index) => (
              <Reveal key={item} delay={index * 0.06} distance={24}>
                <GlowCard className="group flex h-full items-center gap-4 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-[#0077b6] text-white shadow-[0_8px_20px_rgba(0,119,182,0.25)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <p className="font-semibold text-[var(--text-heading)]">{item}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading align="left" eyebrow="Process" title="How it works" />
            <ol className="relative mt-8 space-y-4">
              <span aria-hidden="true" className="pointer-events-none absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-sky-400 via-sky-300/50 to-transparent" />
              {page.workflow.map((item, index) => (
                <li key={item.step} className="relative">
                  <Reveal delay={index * 0.1} distance={20} className="flex gap-4">
                    <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white ring-4 ring-white">
                      {index + 1}
                    </span>
                    <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-sky-200 hover:shadow-[0_12px_30px_rgba(0,119,182,0.08)]">
                      <h3 className="text-lg font-semibold text-[var(--text-heading)]">{item.step}</h3>
                      <p className="mt-1.5 text-[15px] leading-7 text-slate-600">{item.detail}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <SectionHeading align="left" eyebrow="Use cases" title="Where it makes a difference" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {page.useCases.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08} distance={24}>
                  <GlowCard className="h-full p-5">
                    <h3 className="text-lg font-semibold text-[var(--text-heading)]">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.detail}</p>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Industries we commonly support</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {page.industries.map((industry) => (
                  <li key={industry}>
                    <Badge variant="outline" className="border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[var(--accent-foreground)]">
                      {industry}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compare"
            title="How to choose the right approach"
            description="Where this service fits best, and how it compares with the alternatives."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {page.comparison.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.1} distance={30}>
                <GlowCard className="h-full p-7">
                  <h3 className="text-xl font-semibold text-[var(--text-heading)]">{item.label}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-600">{item.value}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-sky-50 p-8 shadow-[0_20px_50px_rgba(0,119,182,0.10)] sm:p-12">
              <DotBackdrop className="opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
              <h2 className="max-w-3xl text-balance text-3xl font-extrabold text-[var(--text-heading)] sm:text-4xl">
                Need a team that can <BrandGradient>actually build this?</BrandGradient>
              </h2>
              <p className="mt-4 max-w-3xl text-lg text-slate-600">
                oryensolutions is a software company in Ahmedabad, India, building practical software, automation and integrations for businesses in India and worldwide.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <GlowLink href={routes.contact} className="h-12 px-7">
                  Talk to our team
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </GlowLink>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-slate-300 bg-white px-7 font-semibold">
                  <Link href={routes.services}>Explore all services</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Frequently asked questions"
              description={`Straight answers about ${page.shortTitle.toLowerCase()} projects: scope, timelines, cost and how we work.`}
            />
          </div>
          <Reveal distance={30}>
            <FaqAccordion items={page.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">Related services</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.relatedSlugs.map((slug) => (
                <GlowCard key={slug} className="p-0">
                  <Link href={pagePath(slug)} className="group flex items-center justify-between gap-3 p-5 font-semibold text-[var(--text-heading)]">
                    {landingPageTitle(slug)}
                    <ArrowRightIcon className="h-4 w-4 text-[var(--primary)] transition-transform group-hover:translate-x-1" />
                  </Link>
                </GlowCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BlogTeaser
        posts={postsRelatedTo(pagePath(page.slug))}
        eyebrow="Further reading"
        title="Guides to help you plan"
        className="bg-slate-50"
      />

      <Footer />
    </main>
  );
}
