import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { CTASection } from "@/components/sections/CTASection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { blogPath } from "@/lib/blog";
import { breadcrumbList, buildMetadata, faqSchema, routes, serviceSchema, webPageSchema } from "@/lib/site";
import { BrandGradient } from "@/components/ui/brand";

const title = "Software Development Company in Ahmedabad";
const description =
  "oryensolutions is a software company in Ahmedabad, Gujarat building websites, web apps, mobile apps, CRMs, SaaS and AI automation for local and global brands.";

export const metadata: Metadata = buildMetadata({
  title: "Software Company in Ahmedabad, Gujarat",
  description,
  path: routes.ahmedabad,
  keywords: [
    "software company in Ahmedabad",
    "software development company in Ahmedabad",
    "web development company in Ahmedabad",
    "mobile app development company Ahmedabad",
    "IT company in Ahmedabad",
    "software company in Gujarat",
    "AI development company Ahmedabad",
    "website development Ahmedabad",
    "React developers Ahmedabad",
    "CRM development Ahmedabad",
  ],
});

const services = [
  { label: "Website & web app development", text: "Fast, SEO-ready business websites, portals and custom web applications.", href: routes.servicesWeb },
  { label: "Mobile app development", text: "Android and iOS apps for customers, field teams and internal operations.", href: "/services/mobile-app-development" },
  { label: "CRM development", text: "Lead, sales and customer management built around how your team actually works.", href: "/services/crm-development-services" },
  { label: "SaaS product development", text: "From MVP to a scalable subscription product with billing and dashboards.", href: "/services/saas-product-development" },
  { label: "AI automation & AI agents", text: "Automate enquiries, documents, reporting and repetitive back-office tasks.", href: "/services/ai-automation-development-services" },
  { label: "API & software integration", text: "Connect your website, CRM, accounting, payments and WhatsApp into one flow.", href: "/services/api-integration-services" },
] as const;

const localReasons = [
  {
    title: "Same time zone, faster decisions",
    text: "Working in IST means quick calls, same-day feedback and no waiting overnight for answers.",
  },
  {
    title: "Built for how Indian businesses run",
    text: "Payment gateways like Razorpay and UPI, GST-ready invoicing, WhatsApp-first customer communication and INR pricing.",
  },
  {
    title: "Direct access to the people building it",
    text: "You talk to the engineers working on your project, not a chain of account managers.",
  },
  {
    title: "Ready for global markets too",
    text: "The same team delivers for clients in the US and worldwide, so your product is built to international standards.",
  },
] as const;

const industries = [
  "Manufacturing & textiles",
  "Pharma & healthcare",
  "Real estate & construction",
  "Education & coaching",
  "Trading & distribution",
  "Retail & e-commerce",
  "Logistics",
  "Startups & SaaS",
] as const;

const faqs = [
  {
    question: "What does a software development company in Ahmedabad cost?",
    answer:
      "Indicative ranges: a business website typically costs ₹40,000 to ₹3 lakh, a custom web application ₹3 lakh to ₹25 lakh, and a SaaS MVP ₹8 lakh to ₹30 lakh. The final price depends on scope, integrations and design depth. We share a fixed estimate after a free consultation.",
  },
  {
    question: "How long does it take to build a website or app?",
    answer:
      "Most projects launch in 4 to 12 weeks. A business website is usually the fastest; web apps, mobile apps and CRMs take longer depending on features and integrations. We demo working software every sprint so you see progress early.",
  },
  {
    question: "Do you only work with businesses in Ahmedabad?",
    answer:
      "No. We are based in Ahmedabad, Gujarat and work with businesses across Gujarat, the rest of India and internationally, including clients in the US.",
  },
  {
    question: "Can you improve or take over our existing software?",
    answer:
      "Yes. We can audit an existing website, app or CRM, fix issues, add features, connect it to other tools and take over ongoing maintenance.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send your requirements through the contact form or WhatsApp. We review them, ask a few questions and set up a free consultation to agree scope, timeline and budget.",
  },
] as const;

export default function AhmedabadPage() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: title, path: routes.ahmedabad },
          ]),
          webPageSchema({ name: title, description, path: routes.ahmedabad }),
          serviceSchema({
            name: "Software development in Ahmedabad",
            description,
            path: routes.ahmedabad,
            serviceType: "Custom Software Development",
          }),
          faqSchema([...faqs]),
        ]}
      />
      <Navbar />

      <PageHero
        breadcrumb="Ahmedabad"
        eyebrow="Ahmedabad, Gujarat"
        title={
          <>
            Software Development Company <BrandGradient>in Ahmedabad</BrandGradient>
          </>
        }
        description="We build websites, web and mobile apps, CRMs, SaaS products and AI automation for Ahmedabad businesses that want software that fits how they work, delivered by a local team that stays after launch."
        primaryCta={{ label: "Book a free consultation", href: "#contact" }}
        secondaryCta={{ label: "Explore our services", href: routes.services }}
        chips={["Web & mobile apps", "CRM & ERP", "SaaS", "AI automation", "API integrations"]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we build"
            title="Software development services in Ahmedabad"
            description="One team for your website, apps, internal systems and automation, so everything connects."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group block h-full rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-[0_24px_50px_rgba(2,16,36,0.08)]"
                >
                  <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--navy)]">
                    {service.label}
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-[var(--text-body)]">{service.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why a local team" title="Why Ahmedabad businesses work with oryensolutions" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {localReasons.map((reason) => (
              <li key={reason.title} className="rounded-3xl border border-slate-200 bg-white p-7">
                <h3 className="text-lg font-bold text-[var(--navy)]">{reason.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[var(--text-body)]">{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Industries"
            title="Built for Gujarat's key industries"
            description="From factories and pharma companies to real estate developers and coaching institutes, we build systems that replace spreadsheets, manual follow-ups and disconnected tools."
          />
          <ul className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <li key={industry} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading align="left" eyebrow="FAQ" title="Questions Ahmedabad businesses ask us" />
            <Link
              href={blogPath("custom-software-development-cost-india")}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
            >
              Read the full software cost guide
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
