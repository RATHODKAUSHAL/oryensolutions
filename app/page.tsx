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

const homeTitle = "oryensolutions | Software Company in Ahmedabad, India";

export const metadata: Metadata = {
  ...buildMetadata({
    title: homeTitle,
    description:
      "oryensolutions is a software company in Ahmedabad, India building web apps, React Native mobile apps, custom CRMs, SaaS and AI automation for global clients.",
    path: routes.home,
    keywords: [
      "oryensolutions",
      "oryen solutions",
      "oryensolutions.com",
      "software company in Ahmedabad",
      "custom software development company India",
      "outsource software development to India",
      "hire dedicated developers India",
      "mobile app development company India",
      "AI agent development company",
      "custom CRM development",
    ],
  }),
  // Brand first, and never suffixed by the layout's title template.
  title: { absolute: homeTitle },
};

/** The guides that already earn search impressions get the strongest internal link: the home page. */
const featuredGuides = ["outsourcing-software-development-to-india", "mobile-app-development-cost", "hire-dedicated-developers-india"]
  .map((slug) => blogPostMap[slug])
  .filter(Boolean);

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([{ name: "Home", path: routes.home }]),
          webPageSchema({
            name: "oryensolutions | Software Company in Ahmedabad, India",
            description:
              "Homepage for oryensolutions, a software development company offering web development, mobile apps, AI automation, and software integration services.",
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
