import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getVertical } from "@/lib/verticals";
import { stagger } from "@/lib/utils";
import { OtherVerticals, VerticalCrumbs } from "./shared";

const v = getVertical("ev-logistics");

/** Photographs of the people and vehicles in the network (all in /public/assets). */
const NETWORK_PHOTOS = [
  {
    src: "/assets/hf_20260806_143951_b9e268b4-988c-4f03-8c76-7fddced07800.png",
    alt: "A BikeWo driver in a company polo beside his electric three-wheeler.",
    position: "object-[50%_22%]",
  },
  {
    src: "/assets/shram-sainik.png",
    alt: "A delivery rider with his scooter and cargo box on a busy city street.",
    position: "object-[50%_30%]",
  },
  {
    src: "/assets/hf_20260806_143951_c22f30b8-a28d-42e6-b1e8-774b0a19ba7b.png",
    alt: "A BikeWo electric delivery van in green and navy livery.",
    position: "object-center",
  },
  {
    src: "/assets/hf_20260806_145121_78a71faf-e9a4-4f69-aed6-06b239e1ae81.png",
    alt: "A BikeWo electric scooter parked on a tree-lined street.",
    position: "object-center",
  },
];

const PARTNER_KINDS = ["Fleet operators", "OEMs", "Industry partners"];

/** 01 — EV Logistics. Photograph-led: the network is people and vehicles. */
export function EvLogisticsPage() {
  return (
    <>
      {/* Hero — full-bleed fleet photograph, the network size beside the headline. */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-indigo-950 text-white">
        <Image
          src={v.image}
          alt={v.imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-t from-indigo-950 via-indigo-950/60 to-indigo-950/25"
        />

        <Container className="pb-14 pt-40 md:pb-20">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div>
              <Reveal>
                <VerticalCrumbs name={v.name} onDark />
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-green-300">
                  {v.index} · {v.name}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,1.4rem+5vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
                  {v.headline}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/75">
                  Last-mile and commercial transportation, moved onto electric
                  vehicles and run by a growing driver network.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
                <Button href="/contact" withArrow>
                  Talk to our logistics team
                </Button>
                <Button href="/shram-sainik/apply" variant="onDark">
                  Become a driver-partner
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="glass-dark rounded-2xl p-6 sm:p-8 lg:min-w-[17rem]">
                <p className="font-display text-[clamp(3rem,2rem+3.5vw,4.75rem)] font-semibold leading-none tracking-[-0.04em] text-white">
                  <Counter value={3500} />
                  <span className="text-green-300">+</span>
                </p>
                <p className="mt-3 text-[15px] leading-snug text-white/75">
                  drivers in our network
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* The network — opening paragraph beside the people and vehicles. */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The network</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12]">
                  An electric logistics ecosystem that keeps growing
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-[1.0625rem] leading-relaxed text-slate">
                  {v.intro}
                </p>
              </Reveal>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
              {NETWORK_PHOTOS.map((photo, i) => (
                <Reveal as="li" key={photo.src} delay={stagger(i, 0.05)}>
                  <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-cloud">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 28vw, 45vw"
                      className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.03] ${photo.position}`}
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Key capabilities — four stops on one route. */}
      <Section tone="cloud">
        <Container>
          <SectionHeading
            eyebrow="Key capabilities"
            title="How the logistics ecosystem scales"
          />

          <ol className="relative mt-14 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
            <div
              aria-hidden
              className="absolute left-6 right-6 top-6 hidden border-t-2 border-dashed border-indigo-200 lg:block"
            />
            {v.capabilities.map((capability, i) => (
              <Reveal as="li" key={capability} delay={stagger(i, 0.06)}>
                <div className="relative flex gap-5 lg:block">
                  <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-indigo-800 font-mono text-sm text-white ring-8 ring-cloud">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-display text-[1.125rem] font-semibold leading-snug text-indigo-800 lg:mt-7">
                    {capability}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Partners — the collaboration line from the brief, set large. */}
      <Section tone="dark" className="relative overflow-hidden">
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal>
                <Eyebrow tone="dark">Collaborations</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] leading-[1.12] text-white">
                  Strengthened by strategic collaborations with leading
                  mobility and logistics partners
                </h2>
              </Reveal>
            </div>

            <ul className="divide-y divide-white/15 border-y border-white/15">
              {PARTNER_KINDS.map((kind, i) => (
                <Reveal as="li" key={kind} delay={stagger(i, 0.06)}>
                  <p className="py-6 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] font-semibold tracking-[-0.02em] text-white">
                    {kind}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <OtherVerticals current="ev-logistics" />
    </>
  );
}
