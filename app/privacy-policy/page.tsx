import type { Metadata } from "next";

import { LegalPage, type LegalSection } from "@/components/pages/LegalPage";
import { buildMetadata, routes, siteConfig } from "@/lib/site";

const title = "Privacy Policy";
const description =
  "How Oryen Solutions collects, uses, stores and protects the personal data you share through our website, contact forms and job applications.";
const privacyUpdatedAt = "2026-12-13";

export const metadata: Metadata = buildMetadata({ title, description, path: routes.privacy });

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `${siteConfig.legalName} ("we", "us") is a software development company based in ${siteConfig.addressLocality}, ${siteConfig.addressRegion}, India. We are responsible for the personal data collected through ${siteConfig.url}. This policy is written to meet India's Digital Personal Data Protection Act, 2023.`,
    ],
  },
  {
    heading: "What we collect",
    bullets: [
      "Contact and project enquiries: your name, company name, email address, phone number, the service you are interested in, budget, timeline and your message.",
      "Job applications: your name, email address, phone number, message and the resume file you upload.",
      "Usage data: pages visited, approximate location, device and browser information, collected by Google Analytics through cookies.",
      "Messages you send us directly by email, phone or WhatsApp.",
    ],
  },
  {
    heading: "Why we use it",
    bullets: [
      "To reply to your enquiry, prepare proposals and deliver the services you ask for.",
      "To assess job applications and contact candidates.",
      "To understand how visitors use the website so we can improve it.",
      "To meet legal, tax and accounting obligations.",
    ],
    paragraphs: [
      "We process enquiry and application data on the basis of the consent you give when you submit a form. We do not sell your personal data or use it for automated decisions about you.",
    ],
  },
  {
    heading: "Who we share it with",
    paragraphs: [
      "We share data only with service providers that help us run the website and our business, and only as much as they need: our hosting provider, our email delivery provider (Resend) and Google Analytics. We may also disclose data when the law requires it.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiry records for up to 3 years after our last contact with you, and job applications for up to 12 months, unless you ask us to delete them earlier or the law requires us to keep them longer.",
    ],
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "We use Google Analytics cookies to measure traffic. You can block or delete cookies in your browser settings, or install the Google Analytics opt-out browser add-on, without affecting your use of the site.",
    ],
  },
  {
    heading: "Your rights",
    bullets: [
      "Access a summary of the personal data we hold about you.",
      "Correct or update inaccurate data.",
      "Withdraw consent and ask us to erase your data.",
      "Nominate another person to exercise these rights on your behalf.",
      "Raise a grievance with us, and escalate it to the Data Protection Board of India if it is not resolved.",
    ],
    paragraphs: [`To use any of these rights, email ${siteConfig.email}. We reply within 30 days.`],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use encrypted connections (HTTPS), access controls and reputable service providers to protect your data. No system is completely secure, so please do not send passwords or payment details through our forms.",
    ],
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      `We may update this policy when our practices change; the date at the top shows the latest version. Questions or complaints: ${siteConfig.email} or ${siteConfig.phone}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title={title} description={description} path={routes.privacy} updatedAt={privacyUpdatedAt} sections={sections} />;
}
