import { Locale } from "@/data/i18n";

export type PricingTier = {
  name: string;
  price: string;
  note?: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
};

type PricingContent = {
  eyebrow: string;
  title: string;
  description: string;
  currencyNote: string;
  tiers: PricingTier[];
  footnote: string;
  cta: { label: string; href: string };
};

export const pricing: Record<Locale, PricingContent> = {
  en: {
    eyebrow: "Pricing",
    title: "One fixed price. Paid only if you love it.",
    description:
      "You see the free preview first. If you want it, you pay one fixed price, agreed before you approve anything. No deposits, no surprise invoices.",
    currencyNote: "Prices in USD.",
    tiers: [
      {
        name: "One-page site",
        price: "$700",
        note: "One-time payment",
        tagline: "Everything most local shops need, on one fast page.",
        features: [
          "Services and prices, reviews and photos",
          "Call, map and booking button",
          "Built for phones, Google-ready basics",
          "Domain and hosting set up in your name",
        ],
        highlight: true,
        badge: "Most popular",
      },
      {
        name: "Business website",
        price: "from $1,400",
        note: "One-time payment",
        tagline: "For businesses that need more room and more detail.",
        features: [
          "Up to 5 pages",
          "Separate pages for services, gallery, about and contact",
          "Quote or booking form",
          "Everything in the one-page site",
        ],
      },
      {
        name: "Care plan",
        price: "$49/mo",
        note: "Optional, after launch",
        tagline: "Hosting, small updates and help when you need it.",
        features: [
          "Hosting and security updates",
          "Text and photo changes",
          "New prices, hours and services",
          "Help by email",
        ],
      },
    ],
    footnote: "Need online booking, a chatbot or something custom? We quote it separately, before any work starts.",
    cta: { label: "Get my free preview", href: "/kontakt?tema=preview" },
  },

  sr: {
    eyebrow: "Cene",
    title: "Jasne polazne cene, bez iznenađenja na računu.",
    description:
      "Prvo vidiš besplatan preview. Konačnu cenu dogovaramo pre nego što bilo šta odobriš, a ovo su poštene polazne cene da znaš okvir.",
    currencyNote: "Cene u evrima. Konačna cena zavisi od obima.",
    tiers: [
      {
        name: "Landing stranica",
        price: "od €400",
        tagline: "Jedna fokusirana strana koja pretvara interesovanje u upite.",
        features: [
          "Jedna landing strana po meri",
          "Jasna struktura poziva na akciju",
          "Kontakt / upit forma",
          "Mobile-first izrada",
        ],
      },
      {
        name: "Sajt za biznis",
        price: "od €900",
        note: "Tipični projekti padnu €1.100-1.500 sa obimom.",
        tagline: "Kompletan sajt koji gradi poverenje, za uslužne biznise.",
        features: [
          "5-7 strana po meri",
          "Početna, usluge, o nama, kontakt",
          "Struktura fokusirana na konverziju",
          "Mobile-first + osnovni SEO",
        ],
        highlight: true,
        badge: "Najpopularnije",
      },
      {
        name: "AI dodatak",
        price: "od €250",
        note: "Od €500 kao samostalna izrada.",
        tagline: "Chatbot i prikupljanje upita koji rade dok spavaš.",
        features: [
          "Chatbot za česta pitanja / podršku",
          "Tok za prikupljanje upita",
          "Obučen za tvoj biznis",
          "Dodaje se uz bilo koju izradu",
        ],
      },
    ],
    footnote:
      "Konačna cena zavisi od obima. Opciono održavanje - izmene i hosting - od €30/mes.",
    cta: { label: "Želim besplatan preview", href: "/kontakt?tema=preview" },
  },
};
