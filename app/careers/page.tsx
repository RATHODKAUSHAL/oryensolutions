import type { Metadata } from "next";

import { CareersClient } from "@/components/pages/CareersClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbList, buildMetadata, faqSchema, routes, webPageSchema } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers – Software Developer Jobs in Ahmedabad",
  description:
    "Learn about careers at Oryen Solutions and submit your resume for future opportunities in web development, mobile apps, and software integration.",
  path: routes.careers,
  keywords: ["software careers Ahmedabad", "software developer jobs India", "web development careers"],
});

const careerFaqs = [
  {
    question: "Does Oryen Solutions have open jobs right now?",
    answer:
      "As of March 9, 2026, Oryen Solutions does not list active openings on the site, but candidates can still submit a resume for future opportunities.",
  },
  {
    question: "What roles fit Oryen Solutions best?",
    answer:
      "The strongest fit is for candidates with experience in web development, mobile apps, custom integrations, and practical delivery in fast-moving engineering environments.",
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: "Careers", path: routes.careers },
          ]),
          webPageSchema({
            name: "Careers at Oryen Solutions",
            description: "Career page for Oryen Solutions with resume submission for future software and automation roles.",
            path: routes.careers,
          }),
          faqSchema([...careerFaqs]),
        ]}
      />
      <CareersClient />
    </>
  );
}
