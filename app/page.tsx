import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { CTASection } from "@/components/sections/CTASection";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StartupSection } from "@/components/sections/StartupSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { blogPostMap } from "@/lib/blog";
import { homeFaqs } from "@/lib/faqs";
import { breadcrumbList, buildMetadata, faqSchema, routes, serviceSchema, webPageSchema } from "@/lib/site";

const homeTitle = "Oryen Solutions – Custom Software & App Development Company";

export const metadata: Metadata = {
  ...buildMetadata({
    title: homeTitle,
    description:
      "Oryen Solutions builds web platforms, mobile apps, CRM & ERP systems, SaaS products and startup MVPs for clients in the US and worldwide, across 10+ industries. Book a free consultation.",
    path: routes.home,
    keywords: ["custom software development", "mobile app development company", "CRM development company", "SaaS development company"],
  }),
  // Brand first, and never suffixed by the layout's title template.
  title: { absolute: homeTitle },
};

/** The guides that already earn search impressions get the strongest internal link: the home page. */
const featuredGuides = ["outsourcing-software-development-to-india", "mobile-app-development-cost", "custom-software-development-cost-india"]
  .map((slug) => blogPostMap[slug])
  .filter(Boolean);

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([{ name: "Home", path: routes.home }]),
          webPageSchema({
            name: "Oryen Solutions Home",
            description:
              "Homepage for Oryen Solutions, a software development company offering web development, mobile apps, AI automation, and software integration services.",
            path: routes.home,
          }),
          faqSchema([...homeFaqs]),
          serviceSchema({
            name: "Web Development & Digital Solutions",
            description: "Custom websites, SaaS products, CRM systems, and scalable web applications.",
            path: routes.servicesWeb,
            serviceType: "Web Development",
          }),
          serviceSchema({
            name: "Software Integration & Custom Automation",
            description: "Business system integrations, automation pipelines, and workflow orchestration.",
            path: routes.servicesAutomation,
            serviceType: "Software Integration",
          }),
        ]}
      />
      <Navbar />
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <IndustriesSection />
      <StartupSection />
      <WhyChooseUs />
      <ProcessSection />
      <EngagementSection />
      <IntegrationsSection />
      <BlogTeaser posts={featuredGuides} />
      <FAQSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
