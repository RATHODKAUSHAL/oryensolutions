import type { Metadata } from "next";

import { CareersClient } from "@/components/pages/CareersClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbList, buildMetadata, faqSchema, routes, webPageSchema } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Software Developer Jobs in Ahmedabad",
  description:
    "Learn about careers at oryensolutions and submit your resume for future opportunities in web development, mobile apps, and software integration.",
  path: routes.careers,
  keywords: ["oryensolutions careers", "software developer jobs Ahmedabad", "React developer jobs Ahmedabad", "IT jobs Ahmedabad", "web developer jobs Gujarat"],
});

const careerFaqs = [
  {
    question: "Does oryensolutions have open jobs right now?",
    answer:
      "As of March 9, 2026, oryensolutions does not list active openings on the site, but candidates can still submit a resume for future opportunities.",
  },
  {
    question: "What roles fit oryensolutions best?",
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
            name: "Careers at oryensolutions",
            description: "Career page for oryensolutions with resume submission for future software and automation roles.",
            path: routes.careers,
          }),
          faqSchema([...careerFaqs]),
        ]}
      />
      <CareersClient />
    </>
  );
}
