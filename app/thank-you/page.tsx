import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowRightIcon } from "@/components/ui/icons";
import { blogPath, blogPosts } from "@/lib/blog";
import { routes, siteConfig } from "@/lib/site";

// Conversion page: reached only after a successful enquiry, so keep it out of search results.
export const metadata: Metadata = {
  title: "Thank You – Your Enquiry Is In",
  robots: { index: false, follow: true },
};

const nextSteps = [
  { title: "We review your project", text: "Our team reads your brief and notes any questions about scope or goals." },
  { title: "We reply by email", text: "You get initial questions, a suggested approach and times for a short call." },
  { title: "Free consultation", text: "A short call to agree scope, timeline and budget. No obligation." },
] as const;

const suggestedSlugs = ["custom-software-development-cost-india", "how-to-choose-software-development-company"];

export default function ThankYouPage() {
  const suggestedPosts = blogPosts.filter((post) => suggestedSlugs.includes(post.slug));
  const whatsappHref = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

  return (
    <main className="min-h-screen bg-white text-[var(--text-heading)]">
      <Navbar />

      <section className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">Enquiry received</p>
        <h1 className="mt-4 text-4xl font-extrabold text-[var(--navy)] sm:text-5xl">Thank you, we&apos;ve got your project details</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--text-body)]">
          Here&apos;s what happens next. If it&apos;s urgent, message us on WhatsApp and mention your name.
        </p>

        <ol className="mt-10 grid gap-4 sm:grid-cols-3">
          {nextSteps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
                {index + 1}
              </span>
              <h2 className="mt-3 text-lg font-semibold text-[var(--navy)]">{step.title}</h2>
              <p className="mt-1.5 text-[15px] leading-7 text-[var(--text-body)]">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            Message us on WhatsApp
          </a>
          <Link
            href={routes.services}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-[var(--navy)] transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Explore our services
          </Link>
        </div>

        {suggestedPosts.length ? (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-[var(--navy)]">Useful reading while you wait</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {suggestedPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={blogPath(post.slug)}
                    className="group block h-full rounded-2xl border border-slate-200 p-5 transition hover:border-[var(--primary)] hover:shadow-md"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">{post.category}</span>
                    <span className="mt-2 flex items-start gap-2 font-semibold text-[var(--navy)]">
                      {post.title}
                      <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <Footer />
    </main>
  );
}
