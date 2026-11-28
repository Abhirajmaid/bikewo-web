import type { Metadata } from "next";
import { BusinessesDivisionsGrid } from "@/components/business/BusinessesDivisionsGrid";
import { BusinessesFAQ } from "@/components/business/BusinessesFAQ";
import { BusinessesHero } from "@/components/business/BusinessesHero";
import { BusinessesMarket } from "@/components/business/BusinessesMarket";
import { BusinessesPartners } from "@/components/business/BusinessesPartners";
import { BusinessesPlanetBanner } from "@/components/business/BusinessesPlanetBanner";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ROUTE_INDEX, SITE } from "@/lib/site";
import { VERTICALS_INTRO } from "@/lib/verticals";

const entry = ROUTE_INDEX["/businesses"];
const description = entry?.blurb ?? VERTICALS_INTRO;

export const metadata: Metadata = {
  title: entry?.title ?? "Businesses",
  description,
  keywords: [...SITE.keywords],
  alternates: { canonical: "/businesses" },
  openGraph: {
    title: `${entry?.title ?? "Businesses"} — ${SITE.name}`,
    description,
    url: "/businesses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${entry?.title ?? "Businesses"} — ${SITE.name}`,
    description,
  },
};

export default function BusinessesPage() {
  return (
    <>
      <BusinessesHero />
      <BusinessesDivisionsGrid />
      <BusinessesMarket />
      <BusinessesPartners />
      <BusinessesPlanetBanner />
      <BusinessesFAQ />
      <ContactCTA />
    </>
  );
}
