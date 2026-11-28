import Link from "next/link";
import { ArrowRightIcon } from "@/components/brand/Icons";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { VERTICALS, type VerticalSlug } from "@/lib/verticals";
import { cn, stagger } from "@/lib/utils";

/** Mono breadcrumb used by every vertical hero. `onDark` for photo and dark grounds. */
export function VerticalCrumbs({
  name,
  onDark = false,
  className,
}: {
  name: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "eyebrow flex flex-wrap items-center gap-2",
        onDark ? "text-white/70" : "text-slate",
        className,
      )}
    >
      <Link
        href="/"
        className={cn(
          "transition-colors",
          onDark ? "hover:text-white" : "hover:text-indigo-800",
        )}
      >
        Home
      </Link>
      <span aria-hidden>/</span>
      <Link
        href="/businesses"
        className={cn(
          "transition-colors",
          onDark ? "hover:text-white" : "hover:text-indigo-800",
        )}
      >
        Businesses
      </Link>
      <span aria-hidden>/</span>
      <span className={onDark ? "text-green-300" : "text-green-700"}>{name}</span>
    </nav>
  );
}

/**
 * Closing strip: the other four verticals, so a visitor can walk the whole
 * ecosystem from any page. Tone follows the page above it.
 */
export function OtherVerticals({
  current,
  tone = "light",
}: {
  current: VerticalSlug;
  tone?: "light" | "cloud" | "dark";
}) {
  const others = VERTICALS.filter((v) => v.slug !== current);
  const dark = tone === "dark";

  return (
    <section
      className={cn(
        "py-16 md:py-20",
        tone === "cloud" && "bg-cloud",
        dark && "bg-indigo-950",
      )}
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className={cn(
                "text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight",
                dark && "text-white",
              )}
            >
              The rest of the ecosystem
            </h2>
            <Link
              href="/businesses"
              className={cn(
                "group inline-flex items-center gap-2 font-display text-sm font-semibold",
                dark ? "text-green-300" : "text-indigo-800",
              )}
            >
              All five businesses
              <ArrowRightIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={stagger(i, 0.05)}>
              <Link
                href={v.href}
                className={cn(
                  "group flex h-full flex-col rounded-2xl border p-6 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5",
                  dark
                    ? "border-white/12 bg-white/4 hover:border-green-400/50"
                    : "border-indigo-100 bg-white hover:border-indigo-300 hover:shadow-(--shadow-lift)",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    dark ? "text-white/50" : "text-slate-400",
                  )}
                >
                  {v.index}
                </span>
                <span
                  className={cn(
                    "mt-6 font-display text-lg font-semibold leading-snug",
                    dark ? "text-white" : "text-indigo-800",
                  )}
                >
                  {v.name}
                </span>
                <span
                  className={cn(
                    "mt-2 text-[14px] leading-relaxed",
                    dark ? "text-white/65" : "text-slate",
                  )}
                >
                  {v.blurb}
                </span>
                <span
                  className={cn(
                    "mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold",
                    dark ? "text-green-300" : "text-green-700",
                  )}
                >
                  Explore
                  <ArrowRightIcon
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
