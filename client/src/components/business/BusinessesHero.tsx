import Image from "next/image";
import Link from "next/link";
import { BUSINESSES_HERO } from "@/lib/businesses";
import { VERTICALS } from "@/lib/verticals";
import { ArrowRightIcon } from "@/components/brand/Icons";
import { EnergyFlowLines } from "@/components/brand/EnergyFlowLines";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { stagger } from "@/lib/utils";

/** Businesses hero — intro, one photograph, and an index of the five verticals. */
export function BusinessesHero() {
  return (
    <Section className="relative overflow-hidden border-b border-indigo-100 pt-32 pb-20 md:pt-40 md:pb-28">
      <EnergyFlowLines className="bottom-auto h-112 mask-[linear-gradient(to_bottom,black_62%,transparent)] md:h-136" />
      <Container className="relative">
        <PageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Businesses" },
          ]}
          eyebrow={BUSINESSES_HERO.eyebrow}
          title={BUSINESSES_HERO.title}
          lede={BUSINESSES_HERO.lede}
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {BUSINESSES_HERO.ctas.map((cta, i) => (
            <Reveal key={cta.href} delay={stagger(i, 0.04)}>
              <Button
                href={cta.href}
                variant={i === 0 ? "primary" : "ghost"}
                withArrow={i === 0}
              >
                {cta.label}
              </Button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-14 lg:mt-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[21/9] lg:min-h-[22rem] lg:aspect-auto">
            <Image
              src={BUSINESSES_HERO.image.src}
              alt={BUSINESSES_HERO.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {VERTICALS.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={0.1 + stagger(i, 0.05)}>
              <Link
                href={v.href}
                className="group flex h-full flex-col border-t-2 border-green-500 bg-cloud px-5 py-5 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:bg-indigo-100/70"
              >
                <span className="font-mono text-[11px] text-slate-400">{v.index}</span>
                <span className="mt-4 font-display text-[15px] font-semibold leading-snug text-indigo-800">
                  {v.name}
                </span>
                <ArrowRightIcon
                  size={16}
                  className="mt-4 text-green-700 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
