import { Locale } from "@/data/i18n";

// Tri paketa: srednji je istaknut, a skupi Premium je "sidro" koje srednji cini razumnim.
// Paketi se razlikuju po onome sto mi stvarno trosi vreme: broj strana, ko pise tekst,
// krugovi izmena i rok (rok tece od kad stigne materijal klijenta). US: nikad ispod $700. SR: nikad ispod €400.
export type PricingTier = {
  name: string;
  price: string;
  note?: string;
  tagline: string;
  // Poklon uz paket (SR landing: Google profil ili domen).
  gift?: string;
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
  // Red ispod paketa: odrzavanje, AI, posebni zahtevi.
  addons: { label: string; text: string }[];
  cta: { label: string; href: string };
};

export const pricing: Record<Locale, PricingContent> = {
  en: {
    eyebrow: "Pricing",
    title: "One fixed price. Paid only if you love it.",
    description:
      "You see the free preview first. If you want it, you pay one fixed price, agreed before you approve anything. No deposits, no surprise invoices.",
    currencyNote: "Prices in USD. Timelines start once we have your text and photos.",
    tiers: [
      {
        name: "One-page site",
        price: "$700",
        note: "One-time · ready in 5 days",
        tagline: "Everything most local shops need, on one fast page.",
        features: [
          "Services, prices, hours and reviews",
          "Call, map and booking button",
          "Domain and hosting set up in your name",
          "You send the text, we polish it",
          "1 round of revisions",
          "30 days of small fixes after launch",
        ],
      },
      {
        name: "Business website",
        price: "from $1,400",
        note: "One-time · ready in 7 days",
        tagline: "More room for your services, photos and details.",
        features: [
          "Up to 5 pages: services, about, gallery, contact",
          "Quote or booking form",
          "Google Business Profile set up",
          "You send the text, we polish it",
          "2 rounds of revisions",
          "30 days of small fixes after launch",
        ],
        highlight: true,
        badge: "Most popular",
      },
      {
        name: "Premium",
        price: "from $3,500",
        note: "One-time · timeline agreed upfront",
        tagline: "Done for you, start to finish.",
        features: [
          "As many pages as your business needs",
          "Online booking or ordering",
          "We write all the copy",
          "Google Business Profile set up",
          "3 rounds of revisions",
          "3 months of the care plan included",
        ],
      },
    ],
    addons: [
      { label: "Care plan", text: "$49/mo, optional" },
      { label: "AI chatbot", text: "quoted upfront" },
      { label: "Something custom?", text: "Price agreed before we start" },
    ],
    cta: { label: "Get my free preview", href: "/kontakt?tema=preview" },
  },

  sr: {
    eyebrow: "Cene",
    title: "Jasne cene, bez iznenađenja.",
    description:
      "Prvo vidiš besplatan preview. Konačnu cenu dogovaramo pre nego što bilo šta odobriš.",
    currencyNote: "Cene u evrima. Rok teče od kad dobijemo tvoje tekstove i slike.",
    tiers: [
      {
        name: "Landing stranica",
        price: "od €400",
        note: "Jednokratno · gotovo za 5 dana",
        tagline: "Jedna fokusirana strana za poziv ili upit.",
        gift: "Uz to gratis: sređen Google profil, ili domen ako profil već imaš",
        features: [
          "Jedna strana: usluge, cene, radno vreme",
          "Poziv i mapa jednim dodirom",
          "Ti daš tekst, mi ga sredimo",
          "1 krug izmena",
          "30 dana sitnih ispravki posle objave",
        ],
      },
      {
        name: "Sajt za biznis",
        price: "od €750",
        note: "Jednokratno · gotovo za 7 dana",
        tagline: "Više prostora za usluge, slike i detalje.",
        features: [
          "Do 5 strana: usluge, o nama, galerija, kontakt",
          "Forma za upit",
          "Sređen Google profil",
          "Ti daš tekst, mi ga sredimo",
          "2 kruga izmena",
          "30 dana sitnih ispravki posle objave",
        ],
        highlight: true,
        badge: "Najpopularnije",
      },
      {
        name: "Premium",
        price: "od €2.000",
        note: "Jednokratno · rok po dogovoru",
        tagline: "Sve završavamo mi, od početka do kraja.",
        features: [
          "Strana koliko posao traži",
          "Online zakazivanje ili poručivanje",
          "Mi pišemo sve tekstove",
          "Sređen Google profil",
          "3 kruga izmena",
          "3 meseca održavanja gratis",
        ],
      },
    ],
    addons: [
      { label: "Održavanje", text: "€30 mesečno, opciono" },
      { label: "AI dodatak", text: "od €250" },
      { label: "Nešto posebno?", text: "Cena pre početka rada" },
    ],
    cta: { label: "Želim besplatan preview", href: "/kontakt?tema=preview" },
  },
};
