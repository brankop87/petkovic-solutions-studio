import { Locale } from "@/data/i18n";

// Radovi (pocetna i /projekti): samo pravi, zivi sajtovi. Bez tvrdnji o rezultatima dok ih ne
// dobijemo od klijenta. Marko Prevoznik se ne prikazuje (posao nije registrovan).
export type FeaturedWork = {
  name: string;
  domain: string;
  href: string;
  image: string;
  mobileImage: string;
  kind: string;
  meta: string;
  summary: string;
  // Samo proverljive cinjenice o sajtu, bez rezultata.
  facts: string[];
};

export const featuredWork: Record<
  Locale,
  { eyebrow: string; title: string; aside: string; visit: string; items: FeaturedWork[] }
> = {
  en: {
    eyebrow: "Live work",
    title: "Real sites. Live right now.",
    aside: "Not mockups. Open them and click around.",
    visit: "Visit",
    items: [
      {
        name: "Noor Beauty Center",
        domain: "noorbeauty.rs",
        href: "https://www.noorbeauty.rs/",
        image: "/images/projects/noor-2026-12.jpg",
        mobileImage: "/images/projects/noor-mobile-2026-12.jpg",
        kind: "Client site",
        meta: "Nail studio & education · Serbia",
        summary: "Website for a nail studio and training center: services, training programs and a clear way to book.",
        facts: [
          "Serbian and English versions",
          "Booking through WhatsApp and Instagram",
          "Services with prices, gallery and reviews",
          "Contact section with a map",
        ],
      },
      {
        name: "The Cannon",
        domain: "cannonculture.com",
        href: "https://www.cannonculture.com/",
        image: "/images/projects/the-cannon-2026-12.jpg",
        mobileImage: "/images/projects/the-cannon-mobile-2026-12.jpg",
        kind: "Our own project",
        meta: "Arsenal blog · 3 languages",
        summary: "Our own football blog with match reports and news, built and run by us.",
        facts: [
          "Serbian, English and German",
          "Sections for matches, training, competitions and news",
          "Newsletter signup",
        ],
      },
    ],
  },
  sr: {
    eyebrow: "Radovi uživo",
    title: "Pravi sajtovi. Uživo, sada.",
    aside: "Nisu makete. Otvori ih i klikni okolo.",
    visit: "Otvori",
    items: [
      {
        name: "Noor Beauty Center",
        domain: "noorbeauty.rs",
        href: "https://www.noorbeauty.rs/",
        image: "/images/projects/noor-2026-12.jpg",
        mobileImage: "/images/projects/noor-mobile-2026-12.jpg",
        kind: "Sajt za klijenta",
        meta: "Nail studio i edukacija · Kragujevac",
        summary: "Sajt za nail studio i edukacije: usluge, programi edukacije i jasan put do zakazivanja.",
        facts: [
          "Srpska i engleska verzija",
          "Zakazivanje preko WhatsApp-a i Instagrama",
          "Usluge sa cenama, galerija i recenzije",
          "Kontakt sa mapom",
        ],
      },
      {
        name: "The Cannon",
        domain: "cannonculture.com",
        href: "https://www.cannonculture.com/",
        image: "/images/projects/the-cannon-2026-12.jpg",
        mobileImage: "/images/projects/the-cannon-mobile-2026-12.jpg",
        kind: "Naš projekat",
        meta: "Arsenal blog · 3 jezika",
        summary: "Naš fudbalski blog sa utakmicama i vestima, koji sami pravimo i vodimo.",
        facts: [
          "Srpski, engleski i nemački",
          "Rubrike za utakmice, treninge, takmičenja i vesti",
          "Prijava na newsletter",
        ],
      },
    ],
  },
};
