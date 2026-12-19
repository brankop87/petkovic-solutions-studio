import Image from "next/image";
import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { previewContactPath, sampleHost, siteContent } from "@/data/site";
import { featuredWork } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";

// Smaragdno svetlo i pruge desno; tamni sloj sleva cuva citljivost naslova.
const beams: React.CSSProperties[] = [
  { top: -120, right: -200, width: 900, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.38) 0%, rgba(16,185,129,0.10) 40%, rgba(16,185,129,0) 70%)" },
  { top: 60, right: -520, width: 1700, height: 230, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(16,185,129,0) 0%, rgba(16,185,129,0.62) 58%, rgba(16,185,129,0) 100%)", filter: "blur(55px)" },
  { top: 250, right: -560, width: 1700, height: 120, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(52,211,153,0) 0%, rgba(52,211,153,0.5) 60%, rgba(52,211,153,0) 100%)", filter: "blur(34px)" },
  { top: 420, right: -600, width: 1700, height: 170, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(13,148,104,0) 0%, rgba(13,148,104,0.5) 60%, rgba(13,148,104,0) 100%)", filter: "blur(50px)" },
  { top: 330, right: -340, width: 1250, height: 2, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(167,243,208,0) 0%, rgba(167,243,208,0.95) 68%, rgba(167,243,208,0) 100%)" },
  { top: 470, right: -380, width: 1150, height: 1, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(110,231,183,0) 0%, rgba(110,231,183,0.85) 68%, rgba(110,231,183,0) 100%)" },
  { top: 560, right: -300, width: 1000, height: 1, transform: "rotate(-24deg)", background: "linear-gradient(90deg, rgba(167,243,208,0) 0%, rgba(167,243,208,0.55) 68%, rgba(167,243,208,0) 100%)" },
  { inset: 0, background: "linear-gradient(90deg, rgba(4,33,26,0.92) 0%, rgba(4,33,26,0.55) 38%, rgba(4,33,26,0) 62%)" },
];

// Na tamnoj pozadini mint, na svetloj tamnozelena (kontrast).
export function CheckIcon({ color = "#6ee7b7" }: { color?: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L19 7" />
    </svg>
  );
}

export function BrowserShot({
  src,
  alt,
  domain,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  domain: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1511] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/40 px-3 py-2">
        <span className="flex gap-1" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto truncate rounded bg-white/[0.06] px-3 py-0.5 text-[10px] text-[#93b8aa]">{domain}</span>
        <span className="w-6" aria-hidden />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill priority={priority} className="object-cover object-top" sizes={sizes} />
      </div>
    </div>
  );
}

// Kolaz izmisljenih primer-sajtova desno od naslova: pokazuje PONUDU (ovako izgleda tvoj
// preview), a ne jedan rad. Pravi radovi su samo u sekciji ispod, da se nista ne ponavlja.
// Primer-sajtovi zive na demo poddomenu; ovde su samo njihovi snimci.
function SampleCollage({ locale }: { locale: Locale }) {
  const { hero, trades } = siteContent[locale];

  return (
    <div>
      <div className="relative mx-auto w-full max-w-[600px] sm:aspect-[16/11.5]">
        <div className="absolute left-0 top-0 hidden w-[58%] -rotate-3 opacity-70 sm:block">
          <BrowserShot src="/images/samples/sample-barbershop-2026-12b.jpg" alt="" domain="ironside barber co." sizes="350px" />
        </div>
        <div className="absolute right-0 top-[4%] hidden w-[58%] rotate-3 opacity-70 sm:block">
          <BrowserShot src="/images/samples/sample-salon-2026-12b.jpg" alt="" domain="juniper hair studio" sizes="350px" />
        </div>
        <a
          href={`${sampleHost}/serenity-spa`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-[2] block transition-transform duration-300 hover:-translate-y-1 sm:absolute sm:bottom-0 sm:left-[10%] sm:w-[80%]"
        >
          <BrowserShot
            src="/images/samples/sample-serenity-spa-2026-12.jpg"
            alt={locale === "sr" ? "Primer sajta za spa i wellness centar" : "Sample website for a spa and wellness studio"}
            domain="serenity spa"
            sizes="(max-width: 640px) 92vw, 480px"
            priority
          />
        </a>
        <div className="absolute -bottom-4 left-1/2 z-[3] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#0d1f1a] shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          {hero.collageTag}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-sm font-semibold text-[#93b8aa]">{trades.label}</span>
        {trades.items.map((trade) => (
          <a
            key={trade.name}
            href={trade.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[rgba(167,243,208,0.3)] px-3.5 py-1.5 text-sm font-semibold text-[#e8f4ee] transition hover:border-[#6ee7b7] hover:bg-[rgba(110,231,183,0.12)]"
          >
            {trade.name}
          </a>
        ))}
      </div>
    </div>
  );
}

// Recenzija odmah ispod glavnog dugmeta: tu posetilac odlucuje da li da klikne.
function HeroReview({ locale }: { locale: Locale }) {
  const work = featuredWork[locale].items.find((item) => item.review);
  if (!work?.review) return null;
  const { review } = work;

  return (
    <figure className="mt-9 grid max-w-[520px] grid-cols-[44px_1fr] items-start gap-4 rounded-2xl border border-[rgba(167,243,208,0.18)] bg-white/[0.05] px-[18px] py-4">
      <div aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-[#6ee7b7] text-[17px] font-extrabold text-[#04211a]">
        {review.author.charAt(0)}
      </div>
      <div>
        <div className="text-[15px] tracking-[2px] text-[#fbbf24]" aria-label={locale === "sr" ? "5 od 5 zvezdica" : "5 out of 5 stars"}>
          ★★★★★
        </div>
        <blockquote className="mt-1 text-[15.5px] leading-6 text-[#e8f4ee]">„{review.short}“</blockquote>
        <figcaption className="mt-1.5 text-[13.5px] text-[#9fc2b4]">
          {review.author}
          {review.note ? ` · ${review.note}` : ""}
        </figcaption>
      </div>
    </figure>
  );
}

export default function Hero({ locale }: { locale: Locale }) {
  const { hero } = siteContent[locale];

  return (
    <section className="relative isolate overflow-hidden bg-[#04211a] px-6 pb-24 pt-36 sm:px-8 lg:px-10 lg:pb-28 lg:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {beams.map((style, index) => (
          <div key={index} className="absolute" style={style} />
        ))}
      </div>

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <Reveal direction="up">
          <h1 className="text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white [text-wrap:balance]">
            {hero.titleTop}
            <br />
            <span className="text-[#6ee7b7]">{hero.titleAccent}</span>
          </h1>

          <p className="mt-7 max-w-[560px] text-lg leading-8 text-[#bfd9ce]">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap gap-3.5">
            <Link
              href={localePath(previewContactPath, locale)}
              className="rounded-lg bg-white px-7 py-4 text-base font-extrabold text-[#04211a] transition hover:bg-[#d1fae5]"
            >
              {hero.primaryCta}
            </Link>
            <a
              href="#work"
              className="rounded-lg border border-[rgba(110,231,183,0.35)] bg-[rgba(4,40,31,0.6)] px-[26px] py-[15px] text-base font-bold text-white transition hover:border-[#6ee7b7]"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <HeroReview locale={locale} />
        </Reveal>

        <Reveal direction="up" delay={0.15}>
          <SampleCollage locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
