import type { ReactNode } from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { DotBackdrop, GlowLink } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { routes } from "@/lib/site";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumb: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  chips?: readonly string[];
  aside?: ReactNode;
};

// Light hero shared by inner pages so they match the homepage.
export function PageHero({ eyebrow, title, description, breadcrumb, primaryCta, secondaryCta, chips, aside }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white text-[var(--text-heading)]">
      <DotBackdrop className="[mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/3 -z-10 h-[460px] w-[760px] rounded-full bg-sky-200/50 blur-[130px]" />

      <div
        className={`mx-auto grid w-full max-w-7xl gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24 ${
          aside ? "lg:grid-cols-[1.05fr_1fr] lg:items-center" : ""
        }`}
      >
        <div className="fade-up">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href={routes.home} className="transition hover:text-[var(--primary)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">{breadcrumb}</span>
          </nav>

          <Badge variant="outline" className="mt-8 gap-2 border-sky-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--primary)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            {eyebrow}
          </Badge>
          <h1 className={`mt-4 text-balance text-4xl font-extrabold leading-[1.1] text-[var(--text-heading)] sm:text-5xl ${aside ? "" : "max-w-4xl lg:text-6xl"}`}>
            {title}
          </h1>
          <p className={`mt-6 text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 ${aside ? "max-w-xl" : "max-w-2xl"}`}>
            {description}
          </p>

          {chips?.length ? (
            <ul className="mt-7 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip}>
                  <Badge variant="outline" className="border-sky-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
                    {chip}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : null}

          {primaryCta || secondaryCta ? (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <GlowLink href={primaryCta.href} className="h-12 px-7">
                  {primaryCta.label}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </GlowLink>
              ) : null}
              {secondaryCta ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-slate-300 px-7 text-sm font-semibold hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>

        {aside ? <div className="fade-up [animation-delay:150ms]">{aside}</div> : null}
      </div>
    </section>
  );
}
