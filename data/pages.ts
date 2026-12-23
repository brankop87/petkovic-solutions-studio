import { Locale } from "@/data/i18n";

type PagesContent = {
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    lead2: string;
    principleWord: string;
    principles: string[];
    bestFitLabel: string;
    bestFitBody: string;
    cta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    includeLabel: string;
    extras: string[];
    cta: string;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    directEmailLabel: string;
    helpsLabel: string;
    helpsBody: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sending: string;
    submit: string;
    success: string;
    error: string;
    rateLimited: string;
    bookLabel: string;
    bookBody: string;
    bookCta: string;
    bookNote: string;
  };
  // Kontakt strana kad se otvori sa ?tema=ponuda: ista forma, tekst za nekoga
  // ko tek trazi sajt (npr. sa giveaway strane), umesto "posalji svoj sajt".
  contactQuote: {
    title: string;
    lead: string;
    helpsBody: string;
    messagePlaceholder: string;
    submit: string;
  };
};

export const pages: Record<Locale, PagesContent> = {
  en: {
    about: {
      eyebrow: "About",
      title: "A small studio with a direct, hands-on way of working.",
      lead: "Petkovic Solutions builds websites and landing pages for service businesses that need better positioning, a stronger first impression, and a clearer path to inquiries.",
      lead2:
        "The goal is not to feel like a big agency. The goal is to be useful, responsive, and reliable from the first conversation to the final handoff.",
      principleWord: "Principle",
      principles: [
        "Clarity beats noise. A visitor should understand the offer fast.",
        "Credibility matters. Design has to make the business feel trustworthy.",
        "Follow-through matters. Good service does not end after launch.",
      ],
      bestFitLabel: "Best fit clients",
      bestFitBody:
        "Service businesses, local brands, and founder-led companies that know their current website is holding them back.",
      cta: "Get a free estimate",
    },
    services: {
      eyebrow: "Services",
      title: "Focused offers that are easy to explain and easy to buy.",
      intro:
        "The service stack stays intentionally narrow. That makes the offer clearer, the work stronger, and the final product more useful for the kind of businesses you want to reach.",
      includeLabel: "What can be included",
      extras: [
        "Homepage messaging and structure",
        "Responsive development in Next.js",
        "Lead-focused contact flow",
        "Optional AI chatbot or FAQ support",
      ],
      cta: "Tell us what you need",
    },
    work: {
      eyebrow: "Work",
      title: "Real sites. Live right now.",
      intro:
        "Sites we built for clients and for ourselves. Not mockups: open them and click around.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Get a free estimate.",
      lead: "Tell us what your business does and what you need. We reply with the right package, an exact price and a timeline. No obligation.",
      directEmailLabel: "Direct email",
      helpsLabel: "What helps most",
      helpsBody:
        "What you do and where you are based, what the site needs (services, prices, gallery, booking), and a link to your Instagram, Google Maps or current site if you have one.",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder:
        "What does your business do, where are you based, and what should the site include?",
      sending: "Sending...",
      submit: "Get my estimate",
      success: "Message sent successfully.",
      error: "Your message was not sent. Please try again or write to info@petkovicsolutions.com.",
      rateLimited: "Too many messages from this connection. Please try again in a few minutes.",
      bookLabel: "Book a call",
      bookBody:
        "Pick a time that suits you and we go through your business and what you need, live. Twenty minutes, no slides, no obligation.",
      bookCta: "See available times",
      bookNote: "Times are shown in your own timezone.",
    },
    contactQuote: {
      title: "Get a quote for your website.",
      lead: "Tell us what your business does and what you need. We will reply with a price and a timeline, no obligation.",
      helpsBody:
        "What you do and where you are based, what the site needs most (services, prices, gallery, contact), and when you need it.",
      messagePlaceholder: "What does your business do, where are you based, and what should the site include?",
      submit: "Request a quote",
    },
  },

  sr: {
    about: {
      eyebrow: "O nama",
      title: "Mali studio sa direktnim, praktičnim načinom rada.",
      lead: "Petkovic Solutions pravi sajtove i landing stranice za uslužne biznise kojima treba bolje pozicioniranje, jači prvi utisak i jasniji put do upita.",
      lead2:
        "Cilj nije da deluje kao velika agencija. Cilj je da budemo korisni, dostupni i pouzdani od prvog razgovora do konačne predaje.",
      principleWord: "Princip",
      principles: [
        "Jasnoća pobeđuje buku. Posetilac treba brzo da razume ponudu.",
        "Poverenje je bitno. Dizajn mora da učini da biznis deluje pouzdano.",
        "Doslednost je bitna. Dobra usluga se ne završava objavom.",
      ],
      bestFitLabel: "Kome najviše odgovara",
      bestFitBody:
        "Uslužni biznisi, lokalni brendovi i firme koje vodi osnivač, a znaju da ih trenutni sajt koči.",
      cta: "Zatraži besplatnu procenu",
    },
    services: {
      eyebrow: "Usluge",
      title: "Fokusirane ponude koje je lako objasniti i lako kupiti.",
      intro:
        "Spisak usluga je namerno uzak. To čini ponudu jasnijom, rad jačim, a krajnji proizvod korisnijim za biznise koje želiš da dosegneš.",
      includeLabel: "Šta može biti uključeno",
      extras: [
        "Poruka i struktura početne strane",
        "Responzivna izrada u Next.js-u",
        "Kontakt tok fokusiran na upite",
        "Opcioni AI chatbot ili podrška za česta pitanja",
      ],
      cta: "Reci nam šta ti treba",
    },
    work: {
      eyebrow: "Radovi",
      title: "Pravi sajtovi. Uživo, sada.",
      intro:
        "Sajtovi koje smo napravili za klijente i za sebe. Nisu makete: otvori ih i klikni okolo.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Zatraži besplatnu procenu.",
      lead: "Napiši čime se baviš i šta ti treba. Javljamo se sa pravim paketom, tačnom cenom i rokom izrade. Bez obaveze.",
      directEmailLabel: "Direktan mejl",
      helpsLabel: "Šta najviše pomaže",
      helpsBody:
        "Čime se baviš i u kom gradu, šta sajt treba da ima (usluge, cene, galerija, zakazivanje) i link ka Instagramu, Google mapi ili sadašnjem sajtu, ako ga imaš.",
      namePlaceholder: "Tvoje ime",
      emailPlaceholder: "Tvoj mejl",
      messagePlaceholder:
        "Čime se baviš, gde se nalaziš i šta želiš da bude na sajtu.",
      sending: "Šalje se...",
      submit: "Zatraži procenu",
      success: "Poruka je uspešno poslata.",
      error: "Poruka nije poslata. Pokušaj ponovo ili piši na info@petkovicsolutions.com.",
      rateLimited: "Previše poruka sa ove veze. Pokušaj ponovo za nekoliko minuta.",
      bookLabel: "Zakaži razgovor",
      bookBody:
        "Izaberi termin koji ti odgovara i prođemo zajedno kroz tvoj posao i šta ti treba. Dvadeset minuta, bez prezentacije i bez obaveze.",
      bookCta: "Pogledaj slobodne termine",
      bookNote: "Termini se prikazuju u tvojoj vremenskoj zoni.",
    },
    contactQuote: {
      title: "Zatraži ponudu za sajt.",
      lead: "Napiši čime se baviš i šta ti treba. Javljamo se sa cenom i rokom izrade, bez obaveze.",
      helpsBody:
        "Čime se baviš i gde se nalaziš, šta sajt najviše treba da ima (usluge, cene, galerija, kontakt) i do kada ti treba.",
      messagePlaceholder: "Čime se baviš, gde se nalaziš i šta želiš da bude na sajtu.",
      submit: "Zatraži ponudu",
    },
  },
};
