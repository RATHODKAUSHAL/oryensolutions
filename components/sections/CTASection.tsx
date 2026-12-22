import { ArrowRightIcon, ChatIcon, CheckIcon, GlobeIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { routes, siteConfig } from "@/lib/site";
import { BrandGradient, DotBackdrop, GlowCard, GlowLink, Reveal } from "@/components/ui/brand";

const nextSteps = [
  "Tell us about your idea or problem",
  "Get honest advice and a suggested approach",
  "Receive a clear scope, timeline and estimate",
] as const;

const promises = ["Free, no-obligation consultation", "Clear scope, timeline and estimate", "Reply by email with next steps"] as const;

// The only contact form lives on /contact-us; every other page sends visitors there.
export function CTASection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-sky-50 px-6 py-12 sm:px-12 sm:py-14 lg:px-14">
          <DotBackdrop className="opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-sky-200/50 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-100/70 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h2 className="text-balance text-3xl font-extrabold leading-tight text-[var(--text-heading)] sm:text-4xl lg:text-5xl">
                Have a project in mind? <BrandGradient>Let&apos;s talk it through.</BrandGradient>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Free, no-obligation consultation for startups and businesses in the US, India and worldwide.
              </p>

              <ol className="mt-8 space-y-3.5">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-9 grid gap-3 border-t border-sky-100 pt-7 text-sm sm:grid-cols-2">
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-slate-600 transition hover:text-[var(--primary)]">
                  <MailIcon className="h-4 w-4 text-[var(--primary)]" />
                  {siteConfig.email}
                </a>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-slate-600 transition hover:text-[var(--primary)]">
                  <PhoneIcon className="h-4 w-4 text-[var(--primary)]" />
                  {siteConfig.phone}
                </a>
                <a
                  href="https://wa.me/919265885370"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-600 transition hover:text-[var(--primary)]"
                >
                  <ChatIcon className="h-4 w-4 text-[var(--primary)]" />
                  Chat on WhatsApp
                </a>
                <p className="flex items-center gap-3 text-slate-600">
                  <GlobeIcon className="h-4 w-4 text-[var(--primary)]" />
                  Working across time zones
                </p>
              </div>
            </div>

            <GlowCard className="relative p-7 shadow-[0_30px_60px_rgba(0,119,182,0.12)] sm:p-9">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-100 blur-3xl" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Start your project</p>
                <h3 className="relative mt-3 text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">Tell us what you want to build</h3>
                <p className="relative mt-3 text-[15px] leading-7 text-slate-600">
                  Share your idea, budget and timeline on our contact page and we&apos;ll take it from there.
                </p>
                <ul className="relative mt-6 space-y-3">
                  {promises.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100">
                        <CheckIcon className="h-3.5 w-3.5 text-[var(--primary)]" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                  <GlowLink href={routes.contact} className="flex-1">
                    Contact us
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </GlowLink>
                  <a
                    href="https://wa.me/919265885370"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[var(--text-heading)] transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    <ChatIcon className="h-4 w-4" />
                    WhatsApp us
                  </a>
                </div>
              </GlowCard>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
