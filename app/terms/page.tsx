import type { Metadata } from "next";

import { LegalPage, type LegalSection } from "@/components/pages/LegalPage";
import { buildMetadata, routes, siteConfig } from "@/lib/site";

const title = "Terms of Use";
const description = "The terms that apply when you use the Oryen Solutions website and its content.";
const termsUpdatedAt = "2026-12-13";

export const metadata: Metadata = buildMetadata({ title, description, path: routes.terms });

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms apply to your use of ${siteConfig.url}, operated by ${siteConfig.legalName}, ${siteConfig.addressLocality}, ${siteConfig.addressRegion}, India. By using the website you accept them. Project work is governed by a separate written agreement or statement of work, which takes priority over these terms.`,
    ],
  },
  {
    heading: "Website content",
    paragraphs: [
      "The text, design, graphics and code on this website belong to Oryen Solutions unless stated otherwise. You may read, share links to and quote short extracts with credit, but you may not copy or republish substantial parts without our written permission.",
      "Articles, cost ranges, timelines and other information on the website are general guidance, not a quote or professional advice for your situation. A binding price and scope are only given in a written proposal.",
    ],
  },
  {
    heading: "Acceptable use",
    bullets: [
      "Do not use the website or its forms to send spam, malware or unlawful content.",
      "Do not try to gain unauthorised access to the website, its servers or its data.",
      "Do not submit someone else's personal data without their permission.",
    ],
  },
  {
    heading: "Third-party links",
    paragraphs: [
      "The website links to other sites such as LinkedIn, Instagram and WhatsApp. We are not responsible for their content or privacy practices.",
    ],
  },
  {
    heading: "Liability",
    paragraphs: [
      "We work to keep the website accurate and available, but provide it as-is without guarantees. To the extent the law allows, Oryen Solutions is not liable for losses arising from your use of the website or reliance on its content.",
    ],
  },
  {
    heading: "Privacy",
    paragraphs: ["How we handle personal data is described in our Privacy Policy."],
  },
  {
    heading: "Governing law and contact",
    paragraphs: [
      `These terms are governed by the laws of India, and the courts of Ahmedabad, Gujarat have jurisdiction. Questions: ${siteConfig.email}.`,
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title={title} description={description} path={routes.terms} updatedAt={termsUpdatedAt} sections={sections} />;
}
