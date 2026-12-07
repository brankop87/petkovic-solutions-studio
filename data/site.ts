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
  // Sta svaki sajt ima (sekcija #services na pocetnoj).
  includes: {
    eyebrow: string;
    title: string;
    aside: string;
    items: { title: string; body: string }[];
  };
  // Sta sajt radi za svaku nisu iz hero-a.
  trades: {
    eyebrow: string;
    title: string;
    aside: string;
    sampleLink: string;
    sampleTag: string;
    items: { name: string; points: string[]; sample: { slug: string; name: string } }[];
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
    includes: {
      eyebrow: "What you get",
      title: "Everything a local business site needs. Nothing it doesn't.",
      aside: "Every site we build comes with these, including the free preview.",
      items: [
        { title: "Built for phones first", body: "Most customers find you on their phone, so that is where we start." },
        { title: "Call and directions in one tap", body: "A call button and a map, so nobody has to copy your number." },
        { title: "A clear way to book or ask", body: "Your booking link, WhatsApp, or a short quote form. Whatever you already use." },
        { title: "Your services and prices", body: "Listed clearly, so people know what to expect before they call." },
        { title: "Your reviews, up front", body: "Your real Google reviews, shown where people decide." },
        { title: "Google-ready basics", body: "Fast pages and the right titles, so Google knows what you do and where." },
        { title: "Domain and hosting set up", body: "Registered in your name, secure (https), and pointed at your new site." },
        { title: "Yours to keep", body: "You own the domain and the site. No lock-in." },
      ],
    },
    trades: {
      eyebrow: "Built for your trade",
      title: "We know what your customers look for.",
      aside: "One sample site for each trade. The businesses are made up, the design is real. Yours gets built the same way, with your name, prices and photos.",
      sampleLink: "Open sample site",
      sampleTag: "Sample",
      items: [
        {
          name: "Barbershops",
          sample: { slug: "barbershop", name: "Ironside Barber Co." },
          points: ["Book online or call in one tap", "Price list for cuts, fades and shaves", "Your Instagram work as a gallery"],
        },
        {
          name: "Hair & nail salons",
          sample: { slug: "salon", name: "Juniper Hair Studio" },
          points: ["Services with prices and duration", "Booking through the app you already use", "Before and after photos"],
        },
        {
          name: "Cleaning services",
          sample: { slug: "cleaning", name: "BrightNest Cleaning" },
          points: ["Quote request form", "Areas you cover and what is included", "Reviews from homes and offices"],
        },
        {
          name: "Auto shops",
          sample: { slug: "auto-repair", name: "Torque & Tread Auto" },
          points: ["Services and opening hours at a glance", "Call and get directions in one tap", "Your Google reviews up front"],
        },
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
          a: "A one-page site is $700, paid once. Bigger sites start at $1,400. The price is fixed before you approve anything, so there are no surprises.",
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
    },
    includes: {
      eyebrow: "Šta dobijaš",
      title: "Sve što sajtu lokalnog biznisa treba. Ništa što mu ne treba.",
      aside: "Ovo ima svaki sajt koji pravimo, pa i besplatan preview.",
      items: [
        { title: "Prvo za telefon", body: "Većina mušterija te traži sa telefona, pa odatle i počinjemo." },
        { title: "Poziv i put jednim dodirom", body: "Dugme za poziv i mapa, da niko ne mora da prepisuje tvoj broj." },
        { title: "Jasan način za zakazivanje", body: "Tvoj link za zakazivanje, WhatsApp ili kratka forma za upit. Šta god već koristiš." },
        { title: "Usluge i cene", body: "Jasno navedene, da ljudi znaju šta ih čeka pre nego što pozovu." },
        { title: "Recenzije na vidnom mestu", body: "Tvoje prave Google recenzije, tamo gde ljudi odlučuju." },
        { title: "Spremno za Google", body: "Brze strane i pravi naslovi, da Google zna čime se baviš i gde." },
        { title: "Domen i hosting podešeni", body: "Na tvoje ime, sigurno (https) i povezano sa novim sajtom." },
        { title: "Sajt je tvoj", body: "Domen i sajt su tvoji. Nisi vezan za nas." },
      ],
    },
    trades: {
      eyebrow: "Za tvoju vrstu posla",
      title: "Znamo šta tvoje mušterije traže.",
      aside: "Po jedan primer-sajt za svaku vrstu posla. Firme su izmišljene, dizajn je pravi. Tvoj pravimo isto, sa tvojim imenom, cenama i slikama.",
      sampleLink: "Otvori primer",
      sampleTag: "Primer",
      items: [
        {
          name: "Berbernice",
          sample: { slug: "barbershop", name: "Ironside Barber Co." },
          points: ["Zakazivanje online ili poziv jednim dodirom", "Cenovnik šišanja, fejda i brijanja", "Tvoji radovi sa Instagrama kao galerija"],
        },
        {
          name: "Frizerski i nail saloni",
          sample: { slug: "salon", name: "Juniper Hair Studio" },
          points: ["Usluge sa cenom i trajanjem", "Zakazivanje kroz aplikaciju koju već koristiš", "Slike pre i posle"],
        },
        {
          name: "Servisi za čišćenje",
          sample: { slug: "cleaning", name: "BrightNest Cleaning" },
          points: ["Forma za upit i procenu", "Delovi grada koje pokrivaš i šta je uključeno", "Recenzije iz stanova i kancelarija"],
        },
        {
          name: "Auto-servisi",
          sample: { slug: "auto-repair", name: "Torque & Tread Auto" },
          points: ["Usluge i radno vreme na prvi pogled", "Poziv i put do servisa jednim dodirom", "Tvoje Google recenzije na vidnom mestu"],
        },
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
          a: "Cenu dogovaramo unapred, pre nego što bilo šta odobriš, pa nema iznenađenja. Polazne cene su iznad.",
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
