/**
 * Businesses landing page — content for /businesses.
 *
 * The five verticals themselves live in `@/lib/verticals`; this file holds
 * only what is specific to the landing page. Market figures are from the
 * BikeWo Investor Presentation (Aug 2026) and cite their source.
 */

import { SUBSIDIARIES } from "@/lib/content";
import { VERTICALS_INTRO } from "@/lib/verticals";

export const BUSINESSES_HERO = {
  eyebrow: "Our businesses",
  title: "Five businesses. One electric mobility ecosystem.",
  lede: VERTICALS_INTRO,
  image: {
    src: "/assets/hf_20260806_145122_f7847d04-e4a6-488e-9f6b-3d0507bdc52a.png",
    alt: "A row of BikeWo electric three-wheelers parked at a branded facility.",
  },
  ctas: [
    { label: "Explore the businesses", href: "#divisions" },
    { label: "Contact us", href: "/contact" },
  ],
};

export const BUSINESSES_DIVISIONS = {
  eyebrow: "What we do",
  title: "Logistics, assets, energy, electrification and technology.",
  lede: "Each business takes on a different part of electric mobility. Together they make one integrated ecosystem.",
};

/* ------------------------------------------------ Market opportunity */

export const BUSINESSES_MARKET = {
  eyebrow: "Market opportunity",
  title: "A ₹2,500–3,000 crore addressable market in a scaling sector",
  lede: "India’s last-mile market is expanding as e-commerce, faster delivery and urban density reshape fleet demand.",
  sizing: [
    {
      label: "TAM",
      value: "₹65,000+ Cr",
      detail: "India last-mile delivery",
    },
    {
      label: "SAM",
      value: "₹25,000–30,000 Cr",
      detail: "Tech-enabled urban & peri-urban last mile",
    },
    {
      label: "SOM",
      value: "₹2,500–3,000 Cr",
      detail: "BikeWo serviceable obtainable estimate",
    },
  ],
  signals: [
    {
      value: 12.7,
      suffix: "%",
      label: "Market CAGR",
      detail: "India last-mile delivery, 2026–31",
    },
    {
      value: 69.9,
      suffix: "%",
      label: "B2C share",
      detail: "Of India’s last-mile market in 2025",
    },
    {
      value: 54.3,
      suffix: "%",
      label: "E-commerce share",
      detail: "Of last-mile demand in 2025",
    },
    {
      value: 14.3,
      suffix: "%",
      label: "Same-day CAGR",
      detail: "Through 2031 — capacity must flex with peaks",
    },
  ],
  takeaway:
    "As delivery demand becomes faster and more variable, asset-light fleet capacity becomes essential infrastructure.",
  source:
    "Mordor Intelligence, India Last Mile Delivery Market (Aug 2026). SAM and SOM are BikeWo strategic estimates.",
};

/* ---------------------------------------------------------- Partners */

export const BUSINESSES_PARTNERS = {
  eyebrow: "The BikeWo Mobility Group",
  title: "Subsidiaries carrying the masterbrand forward.",
  lede: "Group companies that work alongside the five businesses under the BikeWo name.",
  items: SUBSIDIARIES.map((sub) => ({
    name: sub.name,
    kind: sub.kind,
    copy: sub.copy,
    href: sub.href,
    logo: "logo" in sub ? sub.logo : undefined,
  })),
};

export const BUSINESSES_PLANET = {
  title: "Cleaner capacity.",
  accent: "Smarter fleets.",
  lede: "Electrified last-mile logistics, charging infrastructure and fleet technology, built to move goods with less waste.",
  image: {
    src: "/assets/hf_20260806_143951_c22f30b8-a28d-42e6-b1e8-774b0a19ba7b.png",
    alt: "A BikeWo electric delivery van parked on a city street.",
  },
  cta: { label: "Read our ESG overview", href: "/about/esg" },
};

export const BUSINESSES_FAQ = {
  eyebrow: "FAQ",
  title: "Everything you need to know about our businesses.",
  lede: "How the five businesses fit together, and how to work with us.",
  cta: { label: "Still have a question?", href: "/contact" },
  items: [
    {
      question: "What are BikeWo’s business verticals?",
      answer:
        "BikeWo has five: EV Logistics, Strategic Asset Leasing, Energy Infrastructure, Niche Electrification Projects and Mobility Technology. Each has its own page with its key capabilities.",
    },
    {
      question: "How do the businesses work together?",
      answer:
        "Each one takes on a different part of electric mobility: logistics operations, vehicle assets, energy, specialised projects and technology. Together they form one integrated electric mobility ecosystem.",
    },
    {
      question: "How big is the BikeWo driver network?",
      answer:
        "EV Logistics has a growing network of 3,500+ drivers across its operations, and is expanding across multiple EV fleet categories.",
    },
    {
      question: "Does BikeWo work with OEMs and other partners?",
      answer:
        "Yes. Collaboration with OEMs, technology providers, fleet operators and industry partners runs through several of the businesses, including EV Logistics, Strategic Asset Leasing, Energy Infrastructure and Niche Electrification Projects.",
    },
    {
      question: "Can I work with just one business?",
      answer:
        "Yes. Use the contact page and tell us which business you are interested in. We will point you to the right team.",
      cta: { label: "Get in touch", href: "/contact" },
    },
  ],
};
