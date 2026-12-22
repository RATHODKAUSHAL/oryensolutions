import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowRightIcon } from "@/components/ui/icons";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  // Overrides the layout's index/follow default.
  robots: { index: false, follow: true },
};

const helpfulLinks = [
  { label: "All services", text: "Web, mobile, SaaS, CRM and AI automation.", href: routes.services },
  { label: "Web, Mobile & SaaS", text: "Custom web apps, mobile apps and SaaS products.", href: routes.servicesWeb },
  { label: "AI & Automation", text: "Integrations, AI agents and workflow automation.", href: routes.servicesAutomation },
  { label: "Blog", text: "Guides on cost, timelines and choosing a tech partner.", href: routes.blog },
] as const;

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <Navbar />

      <section className="mx-auto w-full max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">Error 404</p>
        <h1 className="mt-4 text-4xl font-extrabold text-[var(--navy)] sm:text-5xl">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[var(--text-body)]">
          The link may be old or mistyped. Try one of the pages below, or tell us what you&apos;re looking for.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={routes.home}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            Back to home
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-[var(--navy)] transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Book a free consultation
          </Link>
        </div>

        <ul className="mt-14 grid gap-4 text-left sm:grid-cols-2">
          {helpfulLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group block h-full rounded-2xl border border-slate-200 p-5 transition hover:border-[var(--primary)] hover:shadow-md"
              >
                <span className="flex items-center gap-2 font-semibold text-[var(--navy)]">
                  {item.label}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1.5 block text-sm text-slate-600">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
