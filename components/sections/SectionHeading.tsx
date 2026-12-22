import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/brand";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, description, align = "center", tone = "light" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} distance={24}>
      {dark ? (
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]" />
          {eyebrow}
        </p>
      ) : (
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
          <span className="h-px w-6 bg-[var(--primary)]" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-4 text-balance text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-[var(--text-heading)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-pretty text-base leading-7 sm:text-lg sm:leading-8 ${dark ? "text-slate-400" : "text-[var(--text-body)]"}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
