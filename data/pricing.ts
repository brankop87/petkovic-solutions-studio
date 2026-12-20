import { Locale } from "@/data/i18n";

// Cenovnik V1 (21. dec 2026), izvor: Petkovic OPS/Cenovnik-V1-za-sajt.md i OPS /ponude/opcije.
// Sajt mora da prikazuje ISTE brojeve kao OPS. Cene se ne menjaju narednih 10-15 prodajnih razgovora.
// Starter / Business / Premium: srednji (Business) je istaknut, Premium je projekat po meri ("od").
// Ne obecavati besplatan domen ni hosting. Na sajtu od mesecnih iznosa ide samo odrzavanje
// (AI i SMS mesecno jos nisu potvrdjeni). US: nikad ispod $700. SR: nikad ispod 400 €.
export type PricingTier = {
  name: string;
  price: string;
  note?: string;
  tagline: string;
  // Bonus uz paket (Starter: osnovno podesavanje Google Business profila).
  gift?: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
};

type PricingContent = {
  eyebrow: string;
  title: string;
  description: string;
  tiers: PricingTier[];
  // Ispod kartica: dodatne i mesecne usluge, kratko.
  addonsLabel: string;
  addons: string[];
  // Sitna slova na dnu: sta nije ukljuceno + jednokratne cene / rok.
  notes: string[];
  cta: { label: string; href: string };
};

export const pricing: Record<Locale, PricingContent> = {
  en: {
    eyebrow: "Pricing",
    title: "Clear pricing. No unpleasant surprises.",
    description:
      "From a simple online presence to a complete digital solution. Choose the level that fits your business.",
    tiers: [
      {
        name: "Starter",
        price: "from $700",
        note: "One-time · 5 business days",
        tagline: "For small businesses that need a professional online presence.",
        gift: "Bonus: basic Google Business Profile setup",
        features: [
          "One focused page",
          "Your services and business, clearly presented",
          "Contact form and click-to-call",
          "Google Maps integration",
          "Mobile-first design",
          "SEO basics",
          "Connected to your domain",
          "1 round of revisions",
          "30 days of small fixes",
        ],
      },
      {
        name: "Business",
        price: "from $1,400",
        note: "One-time · 7–10 business days",
        tagline: "For companies that want a complete presentation and room for all their services.",
        features: [
          "Up to 5–6 pages",
          "Professional design",
          "Services, about and contact pages",
          "Contact form with instant auto-reply",
          "Google Business Profile",
          "Google Maps integration",
          "SEO basics and Search Console",
          "Mobile-first design",
          "2 rounds of revisions",
          "30 days of small fixes",
        ],
        highlight: true,
        badge: "Most popular",
      },
      {
        name: "Premium",
        price: "from $3,500",
        note: "Custom project · timeline based on scope",
        tagline: "A complete digital solution built around the way your business works.",
        features: [
          "Custom structure and design",
          "Full copywriting",
          "Online booking or ordering",
          "CMS and content management",
          "Advanced integrations",
          "Google and SEO setup",
          "Multilingual support as agreed",
          "3 rounds of revisions",
          "3 months of basic maintenance",
        ],
      },
    ],
    addonsLabel: "Need something more? Every project can be extended.",
    addons: ["Care plans from $80/mo", "AI automation from $599", "Custom projects: individual quote"],
    notes: [
      "Domain, hosting and copywriting are not included in Starter and Business and are charged separately.",
      "Prices in USD. All prices are one-time unless stated otherwise. Delivery time starts once we receive the required materials and the project is confirmed.",
    ],
    cta: { label: "Get a free estimate", href: "/kontakt" },
  },

  sr: {
    eyebrow: "Cene",
    title: "Jasne cene. Bez neprijatnih iznenađenja.",
    description:
      "Od jednostavne prezentacije do kompletnog digitalnog rešenja. Izaberi nivo koji odgovara tvom poslu.",
    tiers: [
      {
        name: "Starter",
        price: "od 400 €",
        note: "Jednokratno · 5 radnih dana",
        tagline: "Za male biznise kojima treba profesionalno prisustvo na internetu.",
        gift: "Bonus: osnovno podešavanje Google Business profila",
        features: [
          "Jedna fokusirana stranica",
          "Predstavljanje usluga i poslovanja",
          "Kontakt forma i dugme za poziv",
          "Google Maps integracija",
          "Mobilna optimizacija",
          "Osnovni SEO",
          "Povezivanje domena",
          "1 krug izmena",
          "30 dana sitnih ispravki",
        ],
      },
      {
        name: "Business",
        price: "od 750 €",
        note: "Jednokratno · 7–10 radnih dana",
        tagline: "Za firme koje žele kompletnu prezentaciju i više prostora za svoje usluge.",
        features: [
          "Do 5–6 stranica",
          "Profesionalni dizajn",
          "Stranice usluga, o nama i kontakt",
          "Kontakt forma sa automatskim odgovorom",
          "Google Business profil",
          "Google Maps integracija",
          "Osnovni SEO i Search Console",
          "Mobilna optimizacija",
          "2 kruga izmena",
          "30 dana sitnih ispravki",
        ],
        highlight: true,
        badge: "Najpopularnije",
      },
      {
        name: "Premium",
        price: "od 2.000 €",
        note: "Projekat po meri · rok prema obimu",
        tagline: "Kompletno digitalno rešenje, prilagođeno načinu na koji tvoj biznis posluje.",
        features: [
          "Struktura i dizajn po meri",
          "Kompletno pisanje sadržaja",
          "Online zakazivanje ili poručivanje",
          "CMS i upravljanje sadržajem",
          "Napredne integracije",
          "Google i SEO podešavanje",
          "Višejezična podrška prema dogovoru",
          "3 kruga izmena",
          "3 meseca osnovnog održavanja",
        ],
      },
    ],
    addonsLabel: "Treba ti nešto više? Svaki projekat može da se proširi.",
    addons: ["Održavanje od 30 €/mes", "AI automatizacija od 250 €", "Posebni projekti: individualna ponuda"],
    notes: [
      "Domen, hosting i pisanje tekstova nisu uključeni u Starter i Business i naplaćuju se posebno.",
      "Sve cene su jednokratne, osim kada je drugačije naznačeno. Rok izrade počinje nakon dostavljanja potrebnih materijala i potvrde projekta.",
    ],
    cta: { label: "Zatraži besplatnu procenu", href: "/kontakt" },
  },
};
