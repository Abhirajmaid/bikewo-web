import Image from "next/image";
import { ArrowRightIcon } from "@/components/brand/Icons";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { getVertical } from "@/lib/verticals";
import { stagger } from "@/lib/utils";
import { MobilityConsole } from "./MobilityConsole";
import { OtherVerticals, VerticalCrumbs } from "./shared";

const v = getVertical("mobility-technology");

/** The four building blocks named in the opening paragraph, in order. */
const BUILDING_BLOCKS = [
  "Digital platforms",
  "Fleet management systems",
  "Data-driven insights",
  "Technology integration",
];

const TABS = v.capabilities.map((label, i) => ({ id: String(i), label }));

/** 05 — Mobility Technology. Product-led: a console, mono labels, a fine grid. */
export function MobilityTechnologyPage() {
  return (
    <>
      {/* Hero — dark, split: text beside the operations-room photograph. */}
      <section className="relative isolate overflow-hidden bg-indigo-950 pb-16 pt-32 text-white md:pb-24 md:pt-40">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(to_bottom,black_60%,transparent)]"
        />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <VerticalCrumbs name={v.name} onDark />
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-green-300">
                  {"// "}
                  {v.index} · Technology
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 font-display text-[clamp(2.25rem,1.3rem+4.2vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  {v.headline}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
                  {v.intro}
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact" withArrow>
                  Talk to our technology team
                </Button>
                <Button href="#platform" variant="onDark">
                  See the platform
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-white/12">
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

      {/* Platform — the four capabilities as an operations console. */}
      <Section id="platform">
        <Container>
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Key capabilities</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12]">
                One operations view across the EV ecosystem
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-12">
            <MobilityConsole tabs={TABS} />
          </Reveal>
        </Container>
      </Section>

      {/* Building blocks — four parts feeding one outcome. */}
      <Section tone="dark" className="py-16 md:py-24 lg:py-24">
        <Container>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-green-300">
              {"// "}How it connects
            </p>
          </Reveal>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {BUILDING_BLOCKS.map((block, i) => (
              <Reveal as="li" key={block} delay={stagger(i, 0.06)}>
                <div className="h-full rounded-xl border border-white/12 bg-white/4 p-5 transition-colors duration-200 hover:bg-white/8">
                  <span className="font-mono text-[11px] text-white/45">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-6 font-display text-[1.0625rem] font-semibold leading-snug text-white">
                    {block}
                  </p>
                </div>
              </Reveal>
            ))}
            <Reveal as="li" delay={stagger(BUILDING_BLOCKS.length, 0.06)}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-xl bg-green-500 p-5">
                <ArrowRightIcon size={22} className="text-indigo-800" />
                <p className="font-display text-[1.0625rem] font-semibold leading-snug text-indigo-800">
                  A connected, intelligent and efficient mobility ecosystem
                </p>
              </div>
            </Reveal>
          </ol>
        </Container>
      </Section>

      <OtherVerticals current="mobility-technology" />
    </>
  );
}
