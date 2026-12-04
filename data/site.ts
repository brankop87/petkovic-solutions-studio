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

type SiteContent = {
  hero: {
    titleTop: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    checks: string[];
  };
  services: { eyebrow: string; title: string; description: string };
  howItWorks: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    aside: string;
    steps: { title: string; body: string }[];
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
    },
    services: {
      eyebrow: "What we offer",
      title: "A focused offer that is easy to understand and easy to buy.",
      description:
        "We keep the offer narrow on purpose: strong websites, high-intent landing pages, and lightweight AI tools that support the sales flow instead of distracting from it.",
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
    },
    services: {
      eyebrow: "Šta nudimo",
      title: "Fokusirana ponuda koju je lako razumeti i lako kupiti.",
      description:
        "Namerno držimo ponudu uskom: jaki sajtovi, landing stranice sa jasnom namerom i laki AI alati koji podržavaju prodaju umesto da odvlače pažnju.",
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
