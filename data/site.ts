import { Locale } from "@/data/i18n";

// Locale-independent
export const brand = "Petkovic Solutions";
export const siteUrl = "https://petkovicsolutions.com";
export const contact = { email: "info@petkovicsolutions.com" };

// Link na spoljni kalendar (Cal.com / Calendly). Postavlja se kao env
// promenljiva BOOKING_URL na Vercelu. Dok nije postavljen ili nije https,
// blok za zakazivanje se jednostavno ne prikazuje - sajt radi normalno.
const rawBookingUrl = process.env.BOOKING_URL ?? "";
export const bookingUrl = rawBookingUrl.startsWith("https://") ? rawBookingUrl : "";

// Kontakt strana = besplatna procena (Cenovnik V1). Sva glavna dugmad vode ovde.
// Stari linkovi sa ?tema=preview i dalje rade: padaju na istu, podrazumevanu verziju.
export const estimateContactPath = "/kontakt";

// Primer-sajtovi zive na demo poddomenu (noindex), nikad u public/ glavnog sajta.
export const sampleHost = "https://demo.petkovicsolutions.com";

type SiteContent = {
  hero: {
    titleTop: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    checks: string[];
    // Natpis ispod kolaza primer-sajtova desno u hero-u.
    collageTag: string;
  };
  // Svetla traka odmah ispod hero-a: kratki dokazi.
  proof: string[];
  // Dugmici ispod kolaza: po jedan izmisljen primer-sajt za svaku vrstu posla.
  trades: {
    label: string;
    items: { name: string; href: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  howItWorks: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    aside: string;
    steps: { title: string; body: string }[];
    // Traka sa obecanjem i dugmetom (koristi je strana /projekti).
    promise: string;
    cta: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export const siteContent: Record<Locale, SiteContent> = {
  en: {
    hero: {
      titleTop: "A website that brings in calls,",
      titleAccent: "at a price you know upfront.",
      subtitle:
        "Websites for barbershops, salons, cleaning and auto shops. Tell us about your business and get a free estimate: what you need, what it costs and when it's ready.",
      primaryCta: "Get a free estimate",
      secondaryCta: "See examples",
      checks: ["Price known upfront", "Ready in 5–10 business days", "You own the site"],
      collageTag: "Sample sites we build",
    },
    proof: ["Real sites, live now", "Price known upfront", "Ready in 5–10 business days", "Launched on your own domain"],
    trades: {
      label: "Sample sites:",
      items: [
        { name: "Barbershops", href: `${sampleHost}/samples/barbershop` },
        { name: "Salons", href: `${sampleHost}/samples/salon` },
        { name: "Spa & wellness", href: `${sampleHost}/serenity-spa` },
        { name: "Cleaning", href: `${sampleHost}/samples/cleaning` },
        { name: "Auto shops", href: `${sampleHost}/samples/auto-repair` },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "Before you ask.",
      items: [
        {
          q: "How much does a website cost?",
          a: "Starter (one page) is from $700, Business (up to 5–6 pages) from $1,400, and Premium, a custom project, from $3,500. You get the exact price in your free estimate, before you pay anything.",
        },
        {
          q: "How does payment work?",
          a: "A 50% deposit to start, the rest when the site goes live. All prices are one-time, except the optional monthly care plan.",
        },
        {
          q: "How long does it take?",
          a: "Starter is ready in 5 business days, Business in 7–10. The clock starts once we have your text and photos and the project is confirmed.",
        },
        {
          q: "What do you need from me?",
          a: "Your business name, services and prices, a few photos and how customers should reach you. An Instagram page or a Google listing is a great place for us to start.",
        },
        {
          q: "What is not included in the price?",
          a: "Domain registration and hosting (hosting comes with the care plan), copywriting in Starter and Business, and advanced features that are not listed. You get a price for any of these upfront.",
        },
        {
          q: "Who owns the site?",
          a: "You do. The site launches on your own domain and everything stays yours.",
        },
        {
          q: "Can I change things later?",
          a: "Yes. Hosting, security, backups and small updates are covered by a care plan from $100/mo, so you never have to touch code.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How it works",
      titleTop: "Three steps.",
      titleBottom: "No surprises at the end.",
      aside: "You know the price and the timeline before you pay anything.",
      steps: [
        {
          title: "Get a free estimate",
          body: "Tell us what you do and what you need. We reply with the right package, an exact price and a timeline.",
        },
        {
          title: "Confirm and we start",
          body: "Pay the 50% deposit and send your text and photos. The clock starts then: 5 business days for Starter, 7–10 for Business.",
        },
        {
          title: "Review and go live",
          body: "You get a link to check everything and ask for changes. Once you approve, the site goes live on your domain and you pay the rest.",
        },
      ],
      promise: "Price and timeline agreed before we start.",
      cta: "Get a free estimate",
    },
    cta: {
      eyebrow: "Ready when you are",
      title: "Find out what your website would cost.",
      description:
        "Tell us a little about your business. We reply with an exact price and timeline, no obligation.",
      primaryCta: "Get a free estimate",
      secondaryCta: "Email us",
    },
  },

  sr: {
    hero: {
      titleTop: "Sajt koji donosi pozive,",
      titleAccent: "po ceni koju znaš unapred.",
      subtitle:
        "Sajtovi za berbernice, salone, servise za čišćenje i auto-servise. Napiši nam par reči o poslu i dobiješ besplatnu procenu: šta ti treba, koliko košta i kad je gotovo.",
      primaryCta: "Zatraži besplatnu procenu",
      secondaryCta: "Pogledaj primere",
      checks: ["Cena poznata unapred", "Gotovo za 5–10 radnih dana", "Sajt je tvoj"],
      collageTag: "Primeri sajtova koje pravimo",
    },
    proof: ["Pravi sajtovi, uživo", "Cena poznata unapred", "Gotovo za 5–10 radnih dana", "Sajt ide na tvoj domen"],
    trades: {
      label: "Primeri:",
      items: [
        { name: "Berbernice", href: `${sampleHost}/samples/barbershop` },
        { name: "Saloni", href: `${sampleHost}/samples/salon` },
        { name: "Spa i wellness", href: `${sampleHost}/serenity-spa` },
        { name: "Čišćenje", href: `${sampleHost}/samples/cleaning` },
        { name: "Auto-servisi", href: `${sampleHost}/samples/auto-repair` },
      ],
    },
    faq: {
      eyebrow: "Pitanja",
      title: "Pre nego što pitaš.",
      items: [
        {
          q: "Koliko košta sajt?",
          a: "Starter (jedna strana) je od 400 €, Business (do 5–6 strana) od 750 €, a Premium, projekat po meri, od 2.000 €. Tačnu cenu dobiješ u besplatnoj proceni, pre nego što bilo šta platiš.",
        },
        {
          q: "Kako ide plaćanje?",
          a: "50% avansa za početak, ostatak kad sajt ode uživo. Sve cene su jednokratne, osim mesečnog održavanja.",
        },
        {
          q: "Koliko traje izrada?",
          a: "Starter je gotov za 5 radnih dana, Business za 7–10. Rok počinje kad dobijemo tvoje tekstove i slike i kad potvrdiš projekat.",
        },
        {
          q: "Šta vam treba od mene?",
          a: "Ime radnje, usluge i cene, par slika i kako mušterije da te kontaktiraju. Instagram profil ili Google stranica su odličan početak.",
        },
        {
          q: "Šta nije uključeno u cenu?",
          a: "Zakup domena i hosting (hosting ide uz mesečno održavanje), pisanje tekstova u Starter i Business paketu i napredne funkcije koje nisu navedene. Za sve to dobiješ cenu unapred.",
        },
        {
          q: "Čiji je sajt?",
          a: "Tvoj. Sajt ide na tvoj domen i sve ostaje tvoje.",
        },
        {
          q: "Mogu li kasnije nešto da menjam?",
          a: "Možeš. Hosting, bezbednost, rezervne kopije i sitne izmene pokriva održavanje, od 25 € mesečno, pa nikad ne moraš da diraš kod.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Kako radimo",
      titleTop: "Tri koraka.",
      titleBottom: "Bez iznenađenja na kraju.",
      aside: "Cenu i rok znaš pre nego što bilo šta platiš.",
      steps: [
        {
          title: "Zatražiš besplatnu procenu",
          body: "Napišeš čime se baviš i šta ti treba. Javimo se sa pravim paketom, tačnom cenom i rokom.",
        },
        {
          title: "Potvrdiš i krećemo",
          body: "Uplatiš 50% avansa i pošalješ tekstove i slike. Od tada teče rok: 5 radnih dana za Starter, 7–10 za Business.",
        },
        {
          title: "Pregledaš i ide uživo",
          body: "Dobiješ link da sve proveriš i tražiš izmene. Kad odobriš, sajt ide na tvoj domen, a ti uplatiš ostatak.",
        },
      ],
      promise: "Cena i rok su dogovoreni pre početka.",
      cta: "Zatraži besplatnu procenu",
    },
    cta: {
      eyebrow: "Kad god si spreman",
      title: "Saznaj koliko bi koštao tvoj sajt.",
      description:
        "Napiši nam par reči o poslu. Javljamo se sa tačnom cenom i rokom, bez obaveze.",
      primaryCta: "Zatraži besplatnu procenu",
      secondaryCta: "Pošalji mejl",
    },
  },
};
