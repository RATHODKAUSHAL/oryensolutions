"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import BlurText from "@/components/reactbits/BlurText";
import CardSwap, { Card } from "@/components/reactbits/CardSwap";
import LightRays from "@/components/reactbits/LightRays";
import Magnet from "@/components/reactbits/Magnet";
import RotatingText from "@/components/reactbits/RotatingText";
import ShinyText from "@/components/reactbits/ShinyText";
import { GlowLink } from "@/components/ui/brand";
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  LayersIcon,
  MobileIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { routes } from "@/lib/site";

const offerings = [
  {
    tab: "Web Apps",
    word: "web platforms",
    icon: CodeIcon,
    summary: "Fast, secure websites, customer portals and web applications that turn visitors into customers.",
    points: ["Next.js & React", "SEO-ready from day one", "Built to scale with traffic"],
    href: routes.servicesWeb,
  },
  {
    tab: "Mobile Apps",
    word: "mobile apps",
    icon: MobileIcon,
    summary: "Android and iOS apps your customers enjoy using, connected to your back office in real time.",
    points: ["React Native & Flutter", "Intuitive UI/UX", "Real-time sync"],
    href: "/services/mobile-app-development",
  },
  {
    tab: "CRM & ERP",
    word: "CRM systems",
    icon: UsersIcon,
    summary: "One place for leads, customers, orders and reports, designed around the way your team sells.",
    points: ["Lead & pipeline tracking", "Automated follow-ups", "Live dashboards"],
    href: "/services/crm-development-services",
  },
  {
    tab: "SaaS",
    word: "SaaS products",
    icon: LayersIcon,
    summary: "From first MVP to a market-ready product, with subscriptions, multi-tenancy and analytics built in.",
    points: ["MVP in weeks", "Billing & subscriptions", "Multi-tenant architecture"],
    href: "/services/saas-product-development",
  },
  {
    tab: "AI & Automation",
    word: "AI agents",
    icon: SparklesIcon,
    summary: "AI agents and automations that take repetitive work off your team, connected to the tools you use.",
    points: ["AI agents & chatbots", "API integrations", "Workflow automation"],
    href: "/services/ai-automation-development-services",
  },
] as const;

const assurances = ["Founder-led delivery", "Weekly sprint demos", "Post-launch support"] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const CARD_SURFACE = "[background:linear-gradient(155deg,rgba(14,42,77,0.92),rgba(3,14,32,0.96))]";

/** One glass service card, used in the 3D card stack (desktop) and the swipe row (mobile). */
function OfferingCard({ item, index }: { item: (typeof offerings)[number]; index: number }) {
  const Icon = item.icon;
  return (
    <div className="flex h-full flex-col p-7">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-[#0077b6] text-white shadow-[0_10px_30px_rgba(56,189,248,0.45)]">
          <Icon className="h-6 w-6" />
        </span>
        <span className="font-mono text-xs tabular-nums text-sky-200/60">
          {String(index + 1).padStart(2, "0")} / {String(offerings.length).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 text-2xl font-bold text-white">{item.tab}</h3>
      <p className="mt-2 text-[15px] leading-6 text-slate-300">{item.summary}</p>
      <ul className="mt-5 space-y-2">
        {item.points.map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 ring-1 ring-sky-300/30">
              <CheckIcon className="h-3 w-3 text-sky-300" />
            </span>
            {point}
          </li>
        ))}
      </ul>
      <Link
        href={item.href}
        className="group/link mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-sky-300 transition hover:text-white"
      >
        Explore {item.tab}
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </div>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  const line = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#020b1a] text-white">
      {/* React Bits LightRays: brand-blue light pouring from the top, bending toward the cursor. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <LightRays
          raysOrigin="top-center"
          raysColor="#38bdf8"
          raysSpeed={0.8}
          lightSpread={0.9}
          rayLength={1.6}
          followMouse
          mouseInfluence={0.12}
          noiseAmount={0.06}
          distortion={0.04}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,197,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,197,255,0.06)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[1100px] -translate-x-1/2 rounded-full bg-[#0077b6]/30 blur-[140px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:min-h-[100svh] lg:pt-28 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-8 lg:pb-28">
        <div className="min-w-0 text-center lg:text-left">
          <motion.div {...line(0)} className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <ShinyText text="Software studio in Ahmedabad · Serving the US & worldwide" color="#bae6fd" shineColor="#ffffff" speed={3} />
            </span>
          </motion.div>

          <h1 className="mt-8 text-balance text-[2.6rem] font-extrabold text-white leading-[1.04] tracking-tight sm:text-6xl xl:text-[4.4rem]">
            <span className="sr-only">
              We build web platforms, mobile apps, CRM systems, SaaS products and AI agents that move your business forward.
            </span>
            <span aria-hidden="true">
              <motion.span {...line(0.1)} className="block">
                We build
              </motion.span>
              <motion.span {...line(0.25)} className="mt-2 block">
                <RotatingText
                  texts={offerings.map((item) => item.word)}
                  rotationInterval={2600}
                  effect="slide"
                  highlight
                  highlightColor="#0077b6"
                  staggerDuration={0.02}
                  staggerFrom="last"
                  mainClassName="mx-auto w-fit text-white shadow-[0_0_0_1px_rgba(125,211,252,0.35),0_18px_50px_rgba(14,165,233,0.45)] lg:mx-0"
                  splitLevelClassName="overflow-hidden pb-[0.08em]"
                />
              </motion.span>
              <motion.span {...line(0.4)} className="mt-2 block bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text pb-[0.06em] text-transparent">
                that move your business forward.
              </motion.span>
            </span>
          </h1>

          <BlurText
            text="oryensolutions is a founder-led software company in Ahmedabad, India. We design, build and support custom software around how your business actually works."
            delay={35}
            animateBy="words"
            direction="bottom"
            className="mx-auto mt-7 max-w-xl justify-center text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:mx-0 lg:justify-start"
          />

          <motion.div {...line(0.7)} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <Magnet padding={60} magnetStrength={4}>
              <GlowLink href={routes.contact} className="h-13 px-8 text-[15px]">
                Book a free consultation
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </GlowLink>
            </Magnet>
            <Magnet padding={60} magnetStrength={5}>
              <Link
                href="#services"
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-8 text-[15px] font-semibold text-white backdrop-blur-md transition hover:border-sky-300/60 hover:bg-white/[0.12]"
              >
                Explore our services
              </Link>
            </Magnet>
          </motion.div>

          <motion.ul {...line(0.85)} className="mt-9 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {assurances.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-slate-300 backdrop-blur-sm"
              >
                <CheckIcon className="h-3.5 w-3.5 text-sky-300" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Desktop: React Bits CardSwap, a 3D stack that cycles through the services. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="relative hidden h-[520px] lg:block"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-10 rounded-full bg-sky-400/20 blur-[90px]" />
          <CardSwap width={440} height={360} cardDistance={56} verticalDistance={64} delay={4200} pauseOnHover theme="dark" cardRadius={28}>
            {offerings.map((item, index) => (
              <Card key={item.tab} className={`border border-white/10 backdrop-blur-xl ${CARD_SURFACE}`}>
                <OfferingCard item={item} index={index} />
              </Card>
            ))}
          </CardSwap>
        </motion.div>

        {/* Mobile and tablet: the same cards as a swipeable row. */}
        <div className="-mx-4 min-w-0 sm:-mx-6 lg:hidden">
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
            {offerings.map((item, index) => (
              <li key={item.tab} className={`w-[82%] max-w-sm shrink-0 snap-center rounded-[28px] border border-white/10 text-left ${CARD_SURFACE}`}>
                <OfferingCard item={item} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
    </section>
  );
}
