import Image from "next/image";
import {
  ArrowRightIcon,
  GrowthIcon,
  LeasingIcon,
  PeopleIcon,
  VehicleIcon,
} from "@/components/brand/Icons";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getVertical } from "@/lib/verticals";
import { stagger } from "@/lib/utils";
import { OtherVerticals, VerticalCrumbs } from "./shared";

const v = getVertical("strategic-asset-leasing");

/** The three mechanisms named in the opening paragraph. */
const MECHANISMS = [
  { label: "Structured leasing models", icon: LeasingIcon },
  { label: "Asset deployment strategies", icon: VehicleIcon },
  { label: "Strategic partnerships", icon: PeopleIcon },
];

/** What those mechanisms are meant to achieve, in the brief's words. */
const OUTCOMES = [
  "Improved access to electric vehicles",
  "Efficient fleet expansion",
  "Efficient asset utilisation",
];

/** 02 — Strategic Asset Leasing. Structured and tabular: a model, then a spec sheet. */
export function StrategicAssetLeasingPage() {
  return (
    <>
      {/* Hero — text beside a single fleet photograph on a cloud ground. */}
      <section className="relative overflow-hidden bg-cloud pb-16 pt-32 md:pb-24 md:pt-40">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <VerticalCrumbs name={v.name} />
              </Reveal>
              <Reveal delay={0.05}>
                <Eyebrow className="mt-8">
                  {v.index} · Asset solutions
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-6 font-display text-[clamp(2.25rem,1.3rem+3.8vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-indigo-800">
                  {v.headline}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-slate">
                  Leasing and deployment of electric vehicle assets for fleet
                  operators and mobility businesses.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact" withArrow>
                  Discuss a leasing need
                </Button>
                <Button href="#capabilities" variant="ghost">
                  See key capabilities
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-(--shadow-deep)">
                <Image
                  src={v.image}
                  alt={v.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* The model — mechanisms in, outcomes out. */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The model</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12]">
                  Wider EV adoption, one structured lease at a time
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-[1.0625rem] leading-relaxed text-slate">
                  {v.intro}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5">
                <ul className="flex flex-col gap-3">
                  {MECHANISMS.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <Reveal as="li" key={item.label} delay={stagger(i, 0.06)}>
                        <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-(--shadow-card)">
                          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-indigo-100">
                            <Icon size={28} />
                          </span>
                          <span className="font-display text-[15px] font-semibold leading-snug text-indigo-800">
                            {item.label}
                          </span>
                        </div>
                      </Reveal>
                    );
                  })}
                </ul>

                <div
                  aria-hidden
                  className="flex items-center justify-center md:flex-col"
                >
                  <span className="h-px w-10 bg-indigo-200 md:h-12 md:w-px" />
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-indigo-800 text-green-300">
                    <ArrowRightIcon size={22} className="rotate-90 md:rotate-0" />
                  </span>
                  <span className="h-px w-10 bg-indigo-200 md:h-12 md:w-px" />
                </div>

                <ul className="flex flex-col gap-3">
                  {OUTCOMES.map((label, i) => (
                    <Reveal as="li" key={label} delay={stagger(i, 0.06)}>
                      <div className="flex h-full items-center gap-4 rounded-2xl bg-indigo-800 p-5">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <GrowthIcon size={28} tone="onDark" />
                        </span>
                        <span className="font-display text-[15px] font-semibold leading-snug text-white">
                          {label}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Key capabilities — a spec sheet. */}
      <Section id="capabilities" tone="cloud">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal>
                  <Eyebrow>Key capabilities</Eyebrow>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="mt-5 text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12]">
                    What the leasing business offers
                  </h2>
                </Reveal>
              </div>
            </div>

            <ol className="border-t-2 border-indigo-800 lg:col-span-8">
              {v.capabilities.map((capability, i) => (
                <Reveal as="li" key={capability} delay={stagger(i, 0.05)}>
                  <div className="grid gap-3 border-b border-indigo-200 py-7 transition-colors duration-200 hover:bg-white md:grid-cols-[6rem_minmax(0,1fr)] md:gap-6 md:px-4">
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-green-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display text-[clamp(1.125rem,1rem+0.7vw,1.5rem)] font-semibold leading-snug text-indigo-800">
                      {capability}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <OtherVerticals current="strategic-asset-leasing" />
    </>
  );
}
