import Link from "next/link";

import { ArrowRightIcon } from "@/components/ui/icons";
import { LogoImage } from "@/components/ui/logo-image";
import { routes } from "@/lib/site";
import { BrandGradient, DarkSection, Reveal } from "@/components/ui/brand";
import LogoLoop from "@/components/reactbits/LogoLoop";

const icon = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

const tools = [
  { name: "React", short: "RC", logo: icon("react", "61DAFB"), role: "Frontend" },
  { name: "Next.js", short: "NX", logo: icon("nextdotjs", "000000"), role: "Web framework" },
  { name: "Node.js", short: "ND", logo: icon("nodedotjs", "5FA04E"), role: "Backend" },
  { name: "TypeScript", short: "TS", logo: icon("typescript", "3178C6"), role: "Language" },
  { name: "PostgreSQL", short: "PG", logo: icon("postgresql", "4169E1"), role: "Database" },
  { name: "MongoDB", short: "MG", logo: icon("mongodb", "47A248"), role: "Database" },
  { name: "Google Cloud", short: "GC", logo: icon("googlecloud", "4285F4"), role: "Cloud" },
  { name: "OpenAI", short: "AI", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg", role: "AI" },
  { name: "Stripe", short: "SP", logo: icon("stripe", "635BFF"), role: "Payments" },
  { name: "Figma", short: "FG", logo: icon("figma", "F24E1E"), role: "Design" },
] as const;

const loopItems = (list: ReadonlyArray<(typeof tools)[number]>) =>
  list.map((tool) => ({ node: <ToolCard tool={tool} />, title: tool.name }));

function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  return (
    <span className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300/40 hover:bg-white/[0.09] hover:shadow-[0_14px_30px_rgba(0,119,182,0.25)]">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white [&_div]:h-8 [&_div]:w-8 [&_img]:h-6 [&_img]:w-6">
        <LogoImage name={tool.name} short={tool.short} logo={tool.logo} />
      </span>
      <span className="text-left">
        <span className="block text-sm font-bold text-white">{tool.name}</span>
        <span className="block text-xs text-slate-400">{tool.role}</span>
      </span>
    </span>
  );
}

export function IntegrationsSection() {
  return (
    <DarkSection id="technology" glow="bottom" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:items-end lg:text-left">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]" />
              Technology
            </p>
            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Built on <BrandGradient>proven technology</BrandGradient>, connected to the tools you already use
            </h2>
          </div>
          <Link
            href={routes.servicesAutomation}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-300/50 hover:bg-white/10"
          >
            Integration services
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Two React Bits logo loops moving in opposite directions. */}
      <Reveal className="mt-10 space-y-4" distance={20}>
        <LogoLoop
          logos={loopItems(tools)}
          speed={60}
          direction="left"
          logoHeight={64}
          gap={16}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#020b1a"
          ariaLabel="Technologies we use"
        />
        <div aria-hidden="true">
          <LogoLoop
            logos={loopItems([...tools].reverse())}
            speed={60}
            direction="right"
            logoHeight={64}
            gap={16}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#020b1a"
          />
        </div>
      </Reveal>
    </DarkSection>
  );
}
