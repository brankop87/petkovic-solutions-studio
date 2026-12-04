import { Locale } from "@/data/i18n";

// Radovi (pocetna i /projekti): samo pravi, zivi sajtovi. Bez tvrdnji o rezultatima dok ih ne
// dobijemo od klijenta. Marko Prevoznik se ne prikazuje (posao nije registrovan).
export type FeaturedWork = {
  name: string;
  domain: string;
  href: string;
  image: string;
  kind: string;
  meta: string;
  summary: string;
};

export const featuredWork: Record<
  Locale,
  { eyebrow: string; title: string; aside: string; visit: string; items: FeaturedWork[] }
> = {
  en: {
    eyebrow: "Live work",
    title: "Real sites. Live right now.",
    aside: "Not mockups. Open them and click around.",
    visit: "Visit site",
    items: [
      {
        name: "Noor Beauty Center",
        domain: "noorbeauty.rs",
        href: "https://www.noorbeauty.rs/",
        image: "/images/projects/noor-2026-12.jpg",
        kind: "Client site",
        meta: "Nail studio & education · Serbia",
        summary: "Services, training programs and a clear way to book.",
      },
      {
        name: "The Cannon",
        domain: "cannonculture.com",
        href: "https://www.cannonculture.com/",
        image: "/images/projects/the-cannon-2026-12.jpg",
        kind: "Our own project",
        meta: "Arsenal blog · 3 languages",
        summary: "Match reports and news, built and run by us.",
      },
    ],
  },
  sr: {
    eyebrow: "Radovi uživo",
    title: "Pravi sajtovi. Uživo, sada.",
    aside: "Nisu makete. Otvori ih i klikni okolo.",
    visit: "Otvori sajt",
    items: [
      {
        name: "Noor Beauty Center",
        domain: "noorbeauty.rs",
        href: "https://www.noorbeauty.rs/",
        image: "/images/projects/noor-2026-12.jpg",
        kind: "Sajt za klijenta",
        meta: "Nail studio i edukacija · Kragujevac",
        summary: "Usluge, programi edukacije i jasan put do zakazivanja.",
      },
      {
        name: "The Cannon",
        domain: "cannonculture.com",
        href: "https://www.cannonculture.com/",
        image: "/images/projects/the-cannon-2026-12.jpg",
        kind: "Naš projekat",
        meta: "Arsenal blog · 3 jezika",
        summary: "Utakmice i vesti, sajt koji sami pravimo i vodimo.",
      },
    ],
  },
};
