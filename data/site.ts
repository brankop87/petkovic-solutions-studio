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

// Kontakt strana u verziji za besplatan preview (dugmad na pocetnoj i u meniju).
export const previewContactPath = "/kontakt?tema=preview";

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
      titleTop: "See your new website",
      titleAccent: "before you pay a dollar.",
      subtitle:
        "Websites for barbershops, salons, cleaning and auto shops. We build a free preview for your business first. You only pay if you love it.",
      primaryCta: "Get my free preview",
      secondaryCta: "See examples",
      checks: ["No upfront payment", "Fixed price, agreed first", "You own the site"],
      collageTag: "This is what your free preview looks like",
    },
    proof: ["Real sites, live now", "Free preview before you pay", "Fixed price, agreed first", "You own the site and domain"],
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
          q: "Is the preview really free?",
          a: "Yes. We build a real page for your business and send you the link. If you don't like it, you don't pay anything and owe us nothing.",
        },
        {
          q: "Why build it before I pay?",
          a: "Because it is the easiest way for you to decide. You see exactly what you are buying, with your name and your services on it.",
        },
        {
          q: "How much does it cost if I say yes?",
          a: "A one-page site is $700, paid once. Bigger sites start at $1,400, and fully done-for-you Premium sites at $3,500. The price is fixed before you approve anything, so there are no surprises.",
        },
        {
          q: "What do you need from me?",
          a: "Your business name, services and prices, a few photos and how customers should reach you. An Instagram page or a Google listing is a great place for us to start.",
        },
        {
          q: "Who owns the site?",
          a: "You do. The domain is registered in your name and the site is yours to keep.",
        },
        {
          q: "Can I change things later?",
          a: "Yes. Updates and hosting are covered by an optional monthly care plan, so you never have to touch code.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How it works",
      titleTop: "Three steps.",
      titleBottom: "You decide at the end.",
      aside: "Most agencies ask for money before you see anything. We do it the other way around.",
      steps: [
        {
          title: "Tell us about your shop",
          body: "Your business name, your services and a few photos. It takes about two minutes.",
        },
        {
          title: "Get your free preview",
          body: "We build a real page with your name on it, not a sketch, and send you the link.",
        },
        {
          title: "Approve and launch",
          body: "Love it? We connect your domain and go live. Don't? You owe nothing.",
        },
      ],
      promise: "Nothing to pay until you approve the preview.",
      cta: "Get my free preview",
    },
    cta: {
      eyebrow: "Ready when you are",
      title: "See your new website before you decide anything.",
      description:
        "Tell us about your shop. We build a free preview and send you the link. You only pay if you love it.",
      primaryCta: "Get my free preview",
      secondaryCta: "Email us",
    },
  },

  sr: {
    hero: {
      titleTop: "Pogledaj svoj novi sajt",
      titleAccent: "pre nego što platiš ijedan dinar.",
      subtitle:
        "Sajtovi za berbernice, salone, servise za čišćenje i auto-servise. Prvo ti besplatno napravimo preview za tvoj posao. Plaćaš samo ako ti se dopadne.",
      primaryCta: "Želim besplatan preview",
      secondaryCta: "Pogledaj primere",
      checks: ["Bez plaćanja unapred", "Cena dogovorena unapred", "Sajt je tvoj"],
      collageTag: "Ovako izgleda tvoj besplatan preview",
    },
    proof: ["Pravi sajtovi, uživo", "Preview pre plaćanja", "Cena dogovorena unapred", "Sajt i domen su tvoji"],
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
          q: "Da li je preview stvarno besplatan?",
          a: "Jeste. Napravimo pravu stranu za tvoj posao i pošaljemo ti link. Ako ti se ne dopadne, ne plaćaš ništa i ništa ne duguješ.",
        },
        {
          q: "Zašto ga pravite pre nego što platim?",
          a: "Zato što ti je tako najlakše da odlučiš. Vidiš tačno šta kupuješ, sa svojim imenom i svojim uslugama.",
        },
        {
          q: "Koliko košta ako kažem da?",
          a: "Landing stranica je od €400, sajt za biznis od €750, a Premium od €2.000. Cenu dogovaramo unapred, pre nego što bilo šta odobriš, pa nema iznenađenja.",
        },
        {
          q: "Šta vam treba od mene?",
          a: "Ime radnje, usluge i cene, par slika i kako mušterije da te kontaktiraju. Instagram profil ili Google stranica su odličan početak.",
        },
        {
          q: "Čiji je sajt?",
          a: "Tvoj. Domen se registruje na tvoje ime i sajt ostaje tvoj.",
        },
        {
          q: "Mogu li kasnije nešto da menjam?",
          a: "Možeš. Izmene i hosting pokriva opciono mesečno održavanje, pa nikad ne moraš da diraš kod.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Kako radimo",
      titleTop: "Tri koraka.",
      titleBottom: "Ti odlučuješ na kraju.",
      aside: "Većina agencija traži novac pre nego što vidiš bilo šta. Mi radimo obrnuto.",
      steps: [
        {
          title: "Pošalji podatke o radnji",
          body: "Ime radnje, usluge i par slika. Treba ti oko dva minuta.",
        },
        {
          title: "Dobiješ besplatan preview",
          body: "Napravimo pravu stranu sa tvojim imenom, ne skicu, i pošaljemo ti link.",
        },
        {
          title: "Odobriš i ide uživo",
          body: "Dopada ti se? Povežemo domen i sajt ide uživo. Ne dopada ti se? Ne duguješ ništa.",
        },
      ],
      promise: "Ne plaćaš ništa dok ne odobriš preview.",
      cta: "Želim besplatan preview",
    },
    cta: {
      eyebrow: "Kad god si spreman",
      title: "Vidi svoj novi sajt pre nego što bilo šta odlučiš.",
      description:
        "Pošalji nam podatke o radnji. Napravimo besplatan preview i pošaljemo ti link. Plaćaš samo ako ti se dopadne.",
      primaryCta: "Želim besplatan preview",
      secondaryCta: "Pošalji mejl",
    },
  },
};
