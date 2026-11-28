import Image from "next/image";
import { BatteryIcon, BoltIcon, BuildingIcon, GreenEnergyIcon } from "@/components/brand/Icons";
import { EnergyFlowLines } from "@/components/brand/EnergyFlowLines";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getVertical } from "@/lib/verticals";
import { stagger } from "@/lib/utils";
import { OtherVerticals, VerticalCrumbs } from "./shared";

const v = getVertical("energy-infrastructure");

/** One icon per capability, in the order the brief lists them. */
const CAPABILITY_ICONS = [BoltIcon, BatteryIcon, BuildingIcon, GreenEnergyIcon];

/** Line ends sit at the centre of each of four equal columns on a 1000-wide canvas. */
const BRANCHES = [125, 375, 625, 875];

const FIELD_PHOTOS = [
  {
    src: "/assets/hf_20260806_143952_059129b3-b95c-4bc3-b79f-2067db331c84.png",
    alt: "A branded EV charging station with several cars charging at dusk.",
  },
  {
    src: "/assets/hero-city.png",
    alt: "A highway through a city with charging canopies along the roadside.",
  },
];

/** 03 — Energy Infrastructure. Dark and immersive: cyan, flow lines, one hub. */
export function EnergyInfrastructurePage() {
  return (
    <>
      {/* Hero — centred type over the brand's energy lines. */}
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-indigo-950 pb-20 pt-36 text-white">
        <EnergyFlowLines className="opacity-70 mask-[linear-gradient(to_bottom,black_55%,transparent)]" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(31_166_184/0.22),transparent_60%)]"
        />

        <Container className="relative text-center">
          <Reveal>
            <VerticalCrumbs name={v.name} onDark className="justify-center" />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
              {v.index} · Energy
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.5rem,1.4rem+5vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
              {v.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/70">
              {v.intro}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact" withArrow>
              Talk to our energy team
            </Button>
            <Button href="#capabilities" variant="onDark">
              See key capabilities
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Hub — one source, four branches. */}
      <Section id="capabilities" tone="dark" className="relative overflow-hidden pt-0 md:pt-0 lg:pt-0">
        <Container className="relative">
          <Reveal>
            <div className="mx-auto flex max-w-sm flex-col items-center text-center">
              <span className="relative flex size-24 items-center justify-center rounded-full border border-cyan/50 bg-indigo-900">
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-cyan/60 [animation:bw-pulse-ring_3.4s_var(--ease-out-expo)_infinite]"
                />
                <BoltIcon size={44} tone="onDark" />
              </span>
              <h2 className="mt-6 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] font-semibold leading-tight text-white">
                Key capabilities
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                Reliable, efficient and scalable energy support for electric
                mobility operations.
              </p>
            </div>
          </Reveal>

          {/* Connectors, desktop only. */}
          <svg
            aria-hidden
            viewBox="0 0 1000 110"
            preserveAspectRatio="none"
            className="mt-2 hidden h-24 w-full lg:block"
          >
            {BRANCHES.map((x) => {
              const d = `M500 0 C500 62 ${x} 48 ${x} 110`;
              return (
                <g key={x} fill="none" vectorEffect="non-scaling-stroke">
                  <path d={d} stroke="rgb(31 166 184 / 0.35)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                  <path
                    d={d}
                    stroke="#35d68f"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeDasharray="12 188"
                    vectorEffect="non-scaling-stroke"
                    className="[animation:bw-line-flow_5s_linear_infinite]"
                  />
                </g>
              );
            })}
          </svg>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-5">
            {v.capabilities.map((capability, i) => {
              const Icon = CAPABILITY_ICONS[i];
              return (
                <Reveal as="li" key={capability} delay={stagger(i, 0.06)}>
                  <div className="flex h-full flex-col rounded-2xl border border-white/10 border-t-2 border-t-cyan bg-white/4 p-6 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:bg-white/7">
                    <span className="flex size-12 items-center justify-center rounded-full bg-cyan/15">
                      <Icon size={28} tone="onDark" />
                    </span>
                    <p className="mt-6 font-display text-[1.0625rem] font-semibold leading-snug text-white">
                      {capability}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* In the field — one statement, two photographs. */}
      <Section tone="dark" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-4xl text-center font-display text-[clamp(1.5rem,1.1rem+2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              Infrastructure that supports{" "}
              <span className="text-cyan">large-scale EV adoption</span>
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
            {FIELD_PHOTOS.map((photo, i) => (
              <Reveal as="li" key={photo.src} delay={stagger(i, 0.06)}>
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl ring-1 ring-white/10">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <OtherVerticals current="energy-infrastructure" tone="dark" />
    </>
  );
}
