import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { PageHero } from "@/components/sections/PageHero";
import { breadcrumbList, routes, webPageSchema } from "@/lib/site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  path: string;
  /** ISO date (YYYY-MM-DD) the document last changed. */
  updatedAt: string;
  sections: LegalSection[];
};

/** Shared layout for the Privacy Policy and Terms pages. */
export function LegalPage({ title, description, path, updatedAt, sections }: LegalPageProps) {
  const updatedLabel = new Date(`${updatedAt}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <StructuredData
        data={[
          breadcrumbList([
            { name: "Home", path: routes.home },
            { name: title, path },
          ]),
          webPageSchema({ name: title, description, path }),
        ]}
      />
      <Navbar />
      <PageHero eyebrow="Legal" title={title} description={description} breadcrumb={title} />

      <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm text-slate-500">
          Last updated: <time dateTime={updatedAt}>{updatedLabel}</time>
        </p>

        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold text-[var(--navy)]">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-4 text-[17px] leading-8 text-[var(--text-body)]">
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-8 text-[var(--text-body)]">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>

      <Footer />
    </main>
  );
}
