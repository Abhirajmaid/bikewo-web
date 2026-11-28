import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getVertical } from "@/lib/verticals";
import { stagger } from "@/lib/utils";
import { OtherVerticals, VerticalCrumbs } from "./shared";

const v = getVertical("niche-electrification");

/** The application areas named in the opening paragraph. */
const SEGMENTS = ["Mobility", "Industrial", "Commercial", "Emerging use cases"];

/** Who the work is done with, as named in the opening paragraph. */
const PARTNERS = ["OEMs", "Technology providers", "Industry stakeholders"];

/** 04 — Niche Electrification Projects. Editorial: type carries the page, amber is the signal. */
export function NicheElectrificationPage() {
  return (
    <>
      {/* Hero — oversized headline beside one tall photograph. */}
      <section className="relative overflow-hidden bg-white pb-16 pt-32 md:pb-24 md:pt-40">
        <Container>
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <VerticalCrumbs name={v.name} />
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-700">
                  <span className="h-0.5 w-10 bg-amber" aria-hidden />
                  {v.index} · Specialised segments
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-6 font-display text-[clamp(2.25rem,1.2rem+3.9vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-indigo-800">
                  {v.headline}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-slate">
                  {v.intro}
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact" withArrow>
                  Bring us a use case
                </Button>
                <Button href="#capabilities" variant="ghost">
                  See key capabilities
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative pb-4 pr-4">
                <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 bg-amber" />
                <div className="relative aspect-4/5 overflow-hidden bg-indigo-950">
                  <Image
                    src={v.image}
                    alt={v.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Where we work — the application areas, set as type. */}
      <Section className="bg-cloud pt-16 md:pt-20 lg:pt-24">
        <Container>
          <Reveal>
            <Eyebrow>Where we work</Eyebrow>
          </Reveal>
          <ul className="mt-8 divide-y divide-indigo-200 border-y border-indigo-200">
            {SEGMENTS.map((segment, i) => (
              <Reveal as="li" key={segment} delay={stagger(i, 0.05)}>
                <div className="group flex items-baseline justify-between gap-6 py-6 md:py-9">
                  <span className="font-display text-[clamp(2.25rem,1.2rem+5.4vw,6.25rem)] font-semibold leading-none tracking-[-0.04em] text-indigo-800 transition-colors duration-200 group-hover:text-amber-700">
                    {segment}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Key capabilities — four cards, amber rule on the left. */}
      <Section id="capabilities">
        <Container>
          <Reveal>
            <Eyebrow>Key capabilities</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-3xl text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12]">
              Specialised electrification, project by project
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
            {v.capabilities.map((capability, i) => (
              <Reveal as="li" key={capability} delay={stagger(i, 0.05)}>
                <div className="flex h-full gap-5 border-l-4 border-amber bg-cloud p-7 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:bg-indigo-100/70">
                  <span className="font-mono text-sm text-amber-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-display text-[1.125rem] font-semibold leading-snug text-indigo-800">
                    {capability}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Partners — a warm band, the collaboration line set large. */}
      <section className="bg-amber py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12] text-indigo-900">
                Specialised electrification, built in partnership across the
                industry
              </h2>
            </Reveal>
            <ul className="divide-y divide-indigo-900/25 border-y border-indigo-900/25">
              {PARTNERS.map((partner, i) => (
                <Reveal as="li" key={partner} delay={stagger(i, 0.06)}>
                  <p className="py-5 font-display text-[clamp(1.375rem,1.1rem+1.4vw,2.25rem)] font-semibold tracking-[-0.02em] text-indigo-900">
                    {partner}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <OtherVerticals current="niche-electrification" tone="cloud" />
    </>
  );
}
