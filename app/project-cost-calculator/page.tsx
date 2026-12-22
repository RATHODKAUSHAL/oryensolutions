import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CostCalculator } from "@/components/pages/CostCalculator";
import { StructuredData } from "@/components/seo/StructuredData";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPath, blogPostMap } from "@/lib/blog";
import { breadcrumbList, buildMetadata, faqSchema, routes, webPageSchema } from "@/lib/site";
import { BrandGradient } from "@/components/ui/brand";

const title = "Software Development Cost Calculator";
const description =
  "Free software and app development cost calculator: estimate your website, mobile app, CRM, SaaS or AI automation cost in India (INR or USD) in seconds.";

export const metadata: Metadata = buildMetadata({
  title: "App & Software Cost Calculator (India)",
  description,
  path: routes.costCalculator,
  image: `${routes.costCalculator}/opengraph-image`,
  keywords: [
    "software development cost calculator",
    "React Native app development cost",
    "cross platform app development cost",
    "app development cost in India",
    "app development cost calculator",
    "website cost calculator India",
    "mobile app cost calculator India",
    "CRM development cost",
    "SaaS development cost",
  ],
});

const factors = [
  { title: "Project type and size", text: "The starting point. A 5-page website and a multi-module CRM are very different amounts of work." },
  { title: "Features", text: "Logins, payments, integrations and AI each add design, development and testing time." },
  { title: "Design level", text: "Proven UI components are fastest; a custom design system with animations takes longer." },
  { title: "Platforms", text: "For mobile apps, one cross-platform codebase costs far less than two separate native apps." },
  { title: "Timeline", text: "Launching sooner means a larger team working in parallel, which adds cost." },
] as const;

const faqs = [
  {
    question: "How accurate is this cost calculator?",
    answer:
      "It gives an indicative range based on typical projects built in India in 2026. Your final price depends on detailed scope, integrations and content. After a short free consultation we share a phased scope with a firm price range.",
  },
  {
    question: "How much does it cost to build an app in India?",
    answer:
      "A simple mobile app typically costs ₹3 lakh to ₹8 lakh, a medium-complexity app ₹8 lakh to ₹20 lakh, and a complex app ₹20 lakh or more. Building one cross-platform app for Android and iOS usually saves 30–40% compared with two native apps.",
  },
  {
    question: "How much does a website cost in India?",
    answer:
      "A business website typically costs ₹40,000 to ₹3 lakh depending on the number of pages, design and features. An e-commerce store usually costs ₹1.5 lakh to ₹8 lakh.",
  },
  {
    question: "What costs are not included in the estimate?",
    answer:
      "Hosting, domains, third-party subscriptions, AI model usage fees, app store accounts and content such as copywriting or photography are billed separately. Ongoing maintenance is usually 15–20% of the build cost per year, shown separately in the calculator.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. Switch the calculator to USD to see the same estimate in US dollars. We work with clients in the US and worldwide.",
  },
] as const;

const costGuides = ["custom-software-development-cost-india", "mobile-app-development-cost", "outsourcing-software-development-to-india"]
  .map((slug) => blogPostMap[slug])
  .filter(Boolean);

export default function CostCalculatorPage() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: title, path: routes.costCalculator },
          ]),
          webPageSchema({ name: title, description, path: routes.costCalculator }),
          faqSchema([...faqs]),
        ]}
      />
      <Navbar />

      <PageHero
        breadcrumb="Cost calculator"
        eyebrow="Free tool"
        title={
          <>
            How much will your software <BrandGradient>cost to build?</BrandGradient>
          </>
        }
        description="Answer five quick questions to get an instant cost and timeline estimate for your website, app, CRM, SaaS product or AI automation. No sign-up needed."
        chips={["Instant estimate", "INR & USD", "Timeline included", "No sign-up"]}
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <CostCalculator />
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="What drives the cost of software"
            description="The calculator combines the same five factors we use when we scope a real project."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {factors.map((factor, index) => (
              <li key={factor.title} className="rounded-3xl border border-slate-200 p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sm font-bold text-[var(--primary)]">{index + 1}</span>
                <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{factor.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-body)]">{factor.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-20 pb-28 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading align="left" eyebrow="FAQ" title="Software cost questions" />
            <Link
              href={blogPath("custom-software-development-cost-india")}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
            >
              Read the full 2026 cost guide
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <BlogTeaser
        posts={costGuides}
        eyebrow="Cost guides"
        title="Go deeper on budgets and pricing"
        description="Detailed 2026 price ranges, example budgets and ways to keep costs under control."
      />

      <Footer />
    </main>
  );
}
