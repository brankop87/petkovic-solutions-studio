import { Locale } from "@/data/i18n";

// Radovi (pocetna i /projekti): samo pravi, zivi sajtovi. Bez tvrdnji o rezultatima dok ih ne
// dobijemo od klijenta. Marko Prevoznik se ne prikazuje (posao nije registrovan).
// Prvi rad u listi je "glavni": na pocetnoj ide velik, sa recenzijom.
export type Review = {
  // Kratka verzija ide u hero, ispod glavnog dugmeta; cela ide pored rada.
  short: string;
  text: string;
  author: string;
  // Na EN: "Translated from Serbian" (Google prevod). Na SR prazno, jer je original.
  note?: string;
};

// "Trenutno u izradi": ime klijenta SAMO uz njegovu dozvolu. Drzi najvise 4-6 nedelja;
// kad sajt ode uzivo, prebaci ga u items, a ako zapne, obrisi ga odavde.
// stage = indeks u inProgress.stages (0 dogovor, 1 dizajn, 2 sadrzaj, 3 uzivo) = korak koji je SADA u toku.
// Pomeri ga rucno kad projekat napreduje.
export type InProgress = { name: string; stage: number };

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
  review?: Review;
};

export const featuredWork: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    aside: string;
    visit: string;
    items: FeaturedWork[];
    inProgress: { title: string; aside: string; stages: string[]; items: InProgress[] };
  }
> = {
  en: {
    eyebrow: "Live work",
    title: "Real sites. Live right now.",
    aside: "Not mockups. Open them and click around.",
    visit: "Visit",
    items: [
      {
        name: "MiniČinke",
        domain: "minicinke.rs",
        href: "https://minicinke.rs/",
        image: "/images/projects/minicinke-2026-12.jpg",
        mobileImage: "/images/projects/minicinke-mobile-2026-12.jpg",
        kind: "Client site",
        meta: "Pancake shop · Smederevska Palanka, Serbia",
        summary: "A family pancake shop. The full menu, delivery and ordering in one place, built for phones first, because that is how people order.",
        facts: [
          "Menu with prices: sweet, savory, premium and mini",
          "Delivery zones and free delivery threshold",
          "Their 4.9★ Google rating shown up front",
        ],
        review: {
          short: "Highly recommended! They did a perfect job on my website, quickly and professionally.",
          text: "Highly recommended! They did a perfect job on my website, quickly and professionally. Easy communication and agreement. In a word, more than satisfied!",
          author: "Marko Radovanović, MiniČinke",
          note: "Google review, translated from Serbian",
        },
      },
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
    inProgress: {
      title: "In progress",
      aside: "These join the list above as soon as they go live.",
      stages: ["Agreed", "Design", "Content", "Live"],
      items: [{ name: "Ljubav od neba", stage: 1 }],
    },
  },
  sr: {
    eyebrow: "Radovi uživo",
    title: "Pravi sajtovi. Uživo, sada.",
    aside: "Nisu makete. Otvori ih i klikni okolo.",
    visit: "Otvori",
    items: [
      {
        name: "MiniČinke",
        domain: "minicinke.rs",
        href: "https://minicinke.rs/",
        image: "/images/projects/minicinke-2026-12.jpg",
        mobileImage: "/images/projects/minicinke-mobile-2026-12.jpg",
        kind: "Sajt za klijenta",
        meta: "Palačinkarnica · Smederevska Palanka",
        summary: "Porodična palačinkarnica. Ceo meni, dostava i poručivanje na jednom mestu, napravljeno pre svega za telefon, jer tako ljudi i poručuju.",
        facts: [
          "Meni sa cenama: slatke, slane, premium i mini palačinke",
          "Zone dostave i besplatna dostava od 1.500 din",
          "Njihova ocena istaknuta: 4,9★ na Google-u",
        ],
        review: {
          short: "Svaka preporuka! Sajt su mi odradili perfektno, brzo i profesionalno.",
          text: "Svaka preporuka! Sajt su mi odradili perfektno, brzo i profesionalno. Laka komunikacija i dogovor. Jednom rečju, prezadovoljan!",
          author: "Marko Radovanović, MiniČinke",
          note: "Recenzija na Google-u",
        },
      },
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
    inProgress: {
      title: "Trenutno u izradi",
      aside: "Čim odu uživo, pridružuju se radovima iznad.",
      stages: ["Dogovor", "Dizajn", "Sadržaj", "Uživo"],
      items: [{ name: "Ljubav od neba", stage: 1 }],
    },
  },
};
