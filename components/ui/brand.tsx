"use client";

import { createContext, useContext, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import DotGrid from "@/components/reactbits/DotGrid";
import GradientText from "@/components/reactbits/GradientText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import StarBorder from "@/components/reactbits/StarBorder";
import { cn } from "@/lib/utils";

/**
 * Brand-tuned wrappers around React Bits components, so every section shares one look.
 * Colours follow the site palette: --primary #0077b6, sky accents.
 */

export const BRAND_GRADIENT = ["#0077b6", "#38bdf8", "#0ea5e9", "#0077b6"];
/** Lighter gradient that stays readable on the navy sections. */
export const BRAND_GRADIENT_DARK = ["#7dd3fc", "#e0f2fe", "#38bdf8", "#7dd3fc"];

type Tone = "light" | "dark";
const ToneContext = createContext<Tone>("light");
/** Lets brand components adapt to the section they sit in. */
export const useTone = () => useContext(ToneContext);

/** Glass surface for cards on dark sections. */
export const GLASS =
  "border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.35)]";

/**
 * Dark navy section in the style of the homepage hero: faint grid, blue glow, white headings.
 * Brand components inside it (gradients, glow cards) switch to their dark variants automatically.
 */
export function DarkSection({
  id,
  className,
  children,
  glow = "top",
  grid = true,
  ariaLabel,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  glow?: "top" | "bottom" | "left" | "right" | "none";
  grid?: boolean;
  ariaLabel?: string;
}) {
  const glowClass = {
    top: "-top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2",
    bottom: "-bottom-48 left-1/2 h-[420px] w-[1000px] -translate-x-1/2",
    left: "-left-60 top-1/4 h-[520px] w-[620px]",
    right: "-right-60 top-1/4 h-[520px] w-[620px]",
    none: "hidden",
  }[glow];
  return (
    <ToneContext.Provider value="dark">
      <section id={id} aria-label={ariaLabel} className={cn("theme-dark relative isolate overflow-hidden bg-[#020b1a] text-slate-300", className)}>
        {grid ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,197,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,197,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
          />
        ) : null}
        <div aria-hidden="true" className={cn("pointer-events-none absolute -z-10 rounded-full bg-[#0077b6]/25 blur-[140px]", glowClass)} />
        {children}
      </section>
    </ToneContext.Provider>
  );
}

/** Primary call to action: a brand-blue pill with an animated star border. */
export function GlowLink({ className, children, ...props }: Omit<ComponentProps<typeof Link>, "as">) {
  return (
    <StarBorder
      as={Link}
      theme="light"
      color="#7dd3fc"
      trailColor="#38bdf8"
      backgroundColor="#0077b6"
      textColor="#ffffff"
      borderColor="rgba(0, 119, 182, 0.35)"
      radius={999}
      duration={5}
      glow={0.6}
      hover="brighten"
      className={cn(
        "group text-sm font-bold shadow-[0_14px_34px_rgba(0,119,182,0.3)] transition-transform hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      {children}
    </StarBorder>
  );
}

/** Animated brand gradient for a highlighted word or phrase in a heading. */
export function BrandGradient({ children, className }: { children: ReactNode; className?: string }) {
  const tone = useTone();
  return (
    <GradientText colors={tone === "dark" ? BRAND_GRADIENT_DARK : BRAND_GRADIENT} animationSpeed={6} className={cn("!inline [&_span]:!inline [&_span]:[box-decoration-break:clone]", className)}>
      {children}
    </GradientText>
  );
}

/** Scroll-in reveal. Content is server-rendered, so it stays in the HTML for search engines. */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 40,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) {
  return (
    <AnimatedContent distance={distance} duration={0.8} ease="power3.out" delay={delay} threshold={0.15} className={className}>
      {children}
    </AnimatedContent>
  );
}

/** Interactive dot field used behind heroes. Decorative only. */
export function DotBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10", className)}>
      <DotGrid
        dotSize={4}
        gap={22}
        baseColor="#cfe6f5"
        activeColor="#0077b6"
        proximity={130}
        shockRadius={240}
        shockStrength={4}
        glow={0.3}
        fade={0.6}
      />
    </div>
  );
}

/** Light card with a cursor-following spotlight. */
export function GlowCard({ className, children, style, ...props }: ComponentProps<typeof SpotlightCard>) {
  const dark = useTone() === "dark";
  return (
    <SpotlightCard
      theme={dark ? "dark" : "light"}
      spotlightColor={dark ? "rgba(56, 189, 248, 0.22)" : "rgba(56, 189, 248, 0.3)"}
      className={cn("rounded-3xl p-6", className)}
      style={
        dark
          ? ({
              "--spotlight-card-surface": "rgba(9, 30, 58, 0.72)",
              "--spotlight-card-border": "rgba(148, 197, 255, 0.12)",
              ...style,
            } as CSSProperties)
          : style
      }
      {...props}
    >
      {children}
    </SpotlightCard>
  );
}
