import { GlowCard, Reveal } from "@/components/ui/brand";
import { CheckIcon, EyeIcon, LifebuoyIcon, TargetIcon, UserCheckIcon } from "@/components/ui/icons";

const reasons = [
  {
    title: "You work with the founders",
    text: "No account managers or hand-offs. The people who scope your project are the senior engineers who build it.",
    icon: UserCheckIcon,
  },
  {
    title: "Built around your workflow",
    text: "We map how your team works today before writing code, so the software removes real bottlenecks instead of adding new ones.",
    icon: TargetIcon,
  },
  {
    title: "Progress you can see",
    text: "Agile sprints with a working demo every week. You always know what's done, what's next and where the budget is going.",
    icon: EyeIcon,
  },
  {
    title: "Support after launch",
    text: "Monitoring, updates, security patches and new features, so your software keeps improving long after go-live.",
    icon: LifebuoyIcon,
  },
] as const;

const contrasts = [
  { them: "Generic templates", us: "Built for your process" },
  { them: "Surprise invoices", us: "Clear scope & estimates" },
  { them: "Silent for weeks", us: "Weekly working demos" },
  { them: "Gone after launch", us: "Ongoing support" },
] as const;

/** Bright brand-blue band: the one colour break in the middle of the light homepage sections. */
export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#00406a_0%,#0063a0_45%,#0077b6_75%,#0284c7_100%)] py-20 sm:py-28"
    >
      {/* Grid + light blooms, echoing the hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_40%,black_20%,transparent_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[460px] w-[460px] rounded-full bg-sky-300/30 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[420px] w-[620px] rounded-full bg-[#020b1a]/40 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div>
          <Reveal distance={24}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-200 shadow-[0_0_10px_rgba(186,230,253,0.9)]" />
              Why oryensolutions
            </p>
            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-[2.75rem]">
              A partner that treats your project{" "}
              <span className="relative whitespace-nowrap text-sky-200">
                like its own
                <svg aria-hidden="true" viewBox="0 0 220 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-sky-300/80">
                  <path d="M2 9 C 60 2, 140 2, 218 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="mt-6 text-pretty text-base leading-7 text-sky-100/90 sm:text-lg sm:leading-8">
              Choosing a development partner is a big decision. Here&apos;s what working with us looks like, and what you
              won&apos;t have to deal with.
            </p>
          </Reveal>

          <Reveal className="mt-10" delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-[0_24px_60px_rgba(2,11,26,0.25)] backdrop-blur-xl">
              <div className="grid grid-cols-2 bg-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider">
                <span className="text-sky-100/70">Typical agency</span>
                <span className="text-white">oryensolutions</span>
              </div>
              {contrasts.map((row) => (
                <div key={row.us} className="grid grid-cols-2 border-t border-white/10 px-5 py-3.5 text-sm">
                  <span className="text-sky-100/60 line-through decoration-sky-100/40">{row.them}</span>
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#0077b6]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {row.us}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 0.1} distance={30} className={index % 2 === 1 ? "sm:translate-y-8" : ""}>
                <GlowCard className="group h-full border-white/60 p-7 shadow-[0_24px_60px_rgba(2,11,26,0.28)]">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-[#0077b6] text-white shadow-[0_10px_24px_rgba(0,119,182,0.3)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-3xl font-extrabold leading-none text-sky-100">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-[var(--text-heading)]">{reason.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-600">{reason.text}</p>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
