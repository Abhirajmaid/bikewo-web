/**
 * The five BikeWo business verticals.
 *
 * Source of truth for the businesses landing page, the five vertical pages,
 * the header menu, the home page and the sitemap. Copy comes from
 * "BikeWo — Our Business Verticals" (website content document). Intros and
 * capability lines are used as written; card blurbs only shorten them.
 *
 * Do not add figures here that are not in that document. The one number it
 * gives is the 3,500+ driver network (EV Logistics).
 */

import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export type VerticalSlug =
  | "ev-logistics"
  | "strategic-asset-leasing"
  | "energy-infrastructure"
  | "niche-electrification"
  | "mobility-technology";

export type Vertical = {
  slug: VerticalSlug;
  index: string;
  href: string;
  /** Name as it appears in menus, cards and breadcrumbs. */
  name: string;
  /** Short label for compact lists. */
  short: string;
  /** Sub-heading from the document; used as the page's h1. */
  headline: string;
  /** Opening paragraph, as written in the document. */
  intro: string;
  /** "Key Capabilities", as written in the document. */
  capabilities: readonly string[];
  /** One-sentence summary for cards and menus. */
  blurb: string;
  /** Photograph used on cards (home, businesses, menus). */
  image: string;
  imageAlt: string;
  metaDescription: string;
};

export const VERTICALS: readonly Vertical[] = [
  {
    slug: "ev-logistics",
    index: "01",
    href: "/businesses/ev-logistics",
    name: "EV Logistics",
    short: "Logistics",
    headline: "Powering the future of electric logistics",
    intro:
      "BikeWo is building a scalable electric vehicle logistics ecosystem focused on transforming last-mile and commercial transportation. With a growing network of 3,500+ drivers, the company is expanding its presence across multiple EV fleet categories and strengthening its operational capabilities through strategic collaborations with leading mobility and logistics partners.",
    capabilities: [
      "A growing network of 3,500+ drivers across its operations.",
      "Expansion across diverse electric vehicle fleet categories.",
      "Scalable EV-based last-mile and commercial logistics solutions.",
      "Strategic collaborations with leading fleet operators, OEMs and industry partners.",
    ],
    blurb:
      "A scalable electric logistics ecosystem for last-mile and commercial transportation, with a growing network of 3,500+ drivers.",
    image: "/assets/hf_20260806_145122_f7847d04-e4a6-488e-9f6b-3d0507bdc52a.png",
    imageAlt:
      "A row of BikeWo electric three-wheelers parked at a branded facility.",
    metaDescription:
      "BikeWo EV Logistics: a scalable electric vehicle logistics ecosystem for last-mile and commercial transportation, with a growing network of 3,500+ drivers.",
  },
  {
    slug: "strategic-asset-leasing",
    index: "02",
    href: "/businesses/strategic-asset-leasing",
    name: "Strategic Asset Leasing",
    short: "Asset leasing",
    headline: "Enabling scalable electric mobility through asset solutions",
    intro:
      "BikeWo is developing strategic asset leasing solutions to facilitate wider EV adoption and support the evolving requirements of fleet operators and mobility businesses. Through structured leasing models, asset deployment strategies and strategic partnerships, the company aims to improve access to electric vehicles while supporting efficient fleet expansion and asset utilisation.",
    capabilities: [
      "Strategic leasing and deployment of electric vehicle assets.",
      "Flexible asset acquisition and utilisation models.",
      "Fleet expansion support for mobility and logistics businesses.",
      "Partnerships to facilitate scalable EV deployment.",
    ],
    blurb:
      "Structured leasing models and asset deployment that improve access to electric vehicles and support efficient fleet expansion.",
    image: "/assets/div-leasing.png",
    imageAlt: "Electric cargo vehicles lined up in a fleet yard.",
    metaDescription:
      "BikeWo Strategic Asset Leasing: structured leasing models, asset deployment and partnerships that improve access to electric vehicles for fleet operators and mobility businesses.",
  },
  {
    slug: "energy-infrastructure",
    index: "03",
    href: "/businesses/energy-infrastructure",
    name: "Energy Infrastructure",
    short: "Energy",
    headline: "Building the foundation for electric mobility",
    intro:
      "BikeWo aims to strengthen the electric mobility ecosystem through energy infrastructure initiatives that support the growing requirements of EV fleets. The business focuses on exploring charging infrastructure, energy solutions and strategic collaborations to enable reliable, efficient and scalable energy support for electric mobility operations.",
    capabilities: [
      "EV charging infrastructure development opportunities.",
      "Energy solutions tailored to electric vehicle fleets.",
      "Strategic partnerships across the energy and infrastructure ecosystem.",
      "Infrastructure solutions supporting large-scale EV adoption.",
    ],
    blurb:
      "Charging infrastructure and energy solutions that give EV fleets reliable, efficient and scalable energy support.",
    image: "/assets/div-energy.png",
    imageAlt: "An electric vehicle charging canopy lit up at night.",
    metaDescription:
      "BikeWo Energy Infrastructure: charging infrastructure, energy solutions and partnerships for reliable, efficient and scalable energy support for EV fleets.",
  },
  {
    slug: "niche-electrification",
    index: "04",
    href: "/businesses/niche-electrification",
    name: "Niche Electrification Projects",
    short: "Niche electrification",
    headline: "Driving electrification across emerging mobility segments",
    intro:
      "BikeWo identifies and pursues specialised electrification opportunities across diverse mobility, industrial and commercial applications. By working with OEMs, technology providers and industry stakeholders, the company aims to facilitate the transition towards electric alternatives in specialised vehicle segments and emerging use cases.",
    capabilities: [
      "Specialised electric vehicle deployment projects.",
      "Electrification of commercial and industrial applications.",
      "Collaborations with OEMs and technology partners.",
      "Development of emerging and application-specific EV opportunities.",
    ],
    blurb:
      "Specialised electrification across mobility, industrial and commercial applications, built with OEMs and technology providers.",
    image: "/assets/div-sourcing.png",
    imageAlt: "A warehouse aisle with racked industrial equipment.",
    metaDescription:
      "BikeWo Niche Electrification Projects: specialised electrification across mobility, industrial and commercial applications, with OEMs and technology providers.",
  },
  {
    slug: "mobility-technology",
    index: "05",
    href: "/businesses/mobility-technology",
    name: "Mobility Technology",
    short: "Technology",
    headline: "Technology-driven solutions for a connected EV ecosystem",
    intro:
      "BikeWo integrates technology-driven solutions to enhance fleet operations, improve operational efficiency and support the evolving requirements of the electric mobility sector. Through digital platforms, fleet management systems, data-driven insights and technology integration, the company aims to create a more connected, intelligent and efficient mobility ecosystem.",
    capabilities: [
      "Technology-enabled fleet management solutions.",
      "Digital platforms for mobility and logistics operations.",
      "Fleet monitoring, tracking and operational visibility.",
      "Data-driven insights and technology integration across EV platforms.",
    ],
    blurb:
      "Digital platforms, fleet management systems and data-driven insights that make EV operations more connected and efficient.",
    image: "/assets/div-vzn.png",
    imageAlt: "An operations team at a wall of fleet data screens.",
    metaDescription:
      "BikeWo Mobility Technology: digital platforms, fleet management systems and data-driven insights for a connected, intelligent and efficient EV ecosystem.",
  },
] as const;

export const VERTICALS_INTRO =
  "BikeWo is building an integrated electric mobility ecosystem through logistics, asset solutions, energy infrastructure, specialised electrification and technology.";

export function getVertical(slug: VerticalSlug): Vertical {
  const found = VERTICALS.find((v) => v.slug === slug);
  if (!found) throw new Error(`Unknown vertical: ${slug}`);
  return found;
}

/** Shared page metadata so the five pages cannot drift apart. */
export function verticalMetadata(slug: VerticalSlug): Metadata {
  const v = getVertical(slug);
  const title = `${v.name} — ${SITE.name}`;
  return {
    title: v.name,
    description: v.metaDescription,
    alternates: { canonical: v.href },
    openGraph: {
      title,
      description: v.metaDescription,
      url: v.href,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: v.metaDescription,
    },
  };
}
