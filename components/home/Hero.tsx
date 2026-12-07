import Image from "next/image";
import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { previewContactPath, siteContent } from "@/data/site";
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

export function CheckIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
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

// Kolaz pravih sajtova desno od naslova: posetilac odmah vidi rad, ne samo obecanje.
function HeroCollage({ locale }: { locale: Locale }) {
  const [noor, cannon] = featuredWork[locale].items;

  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[600px]" aria-label={featuredWork[locale].eyebrow}>
      <div className="absolute right-0 top-0 w-[84%]">
        <BrowserShot src={noor.image} alt={`${noor.name} (${noor.domain})`} domain={noor.domain} sizes="(max-width: 1024px) 80vw, 500px" priority />
      </div>
      <div className="absolute bottom-[4%] left-0 w-[72%]">
        <BrowserShot src={cannon.image} alt={`${cannon.name} (${cannon.domain})`} domain={cannon.domain} sizes="(max-width: 1024px) 70vw, 430px" priority />
      </div>
      <div className="absolute bottom-0 right-[3%] w-[24%] overflow-hidden rounded-[22px] border-[5px] border-[#0b1511] bg-[#0b1511] shadow-[0_30px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
        <div className="relative aspect-[390/844]">
          <Image src={noor.mobileImage} alt={`${noor.name}, mobile`} fill priority className="object-cover object-top" sizes="150px" />
        </div>
      </div>
    </div>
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

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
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

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-semibold text-[#93b8aa]">
            {hero.checks.map((check) => (
              <li key={check} className="inline-flex items-center gap-2">
                <CheckIcon />
                {check}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal direction="up" delay={0.15}>
          <HeroCollage locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
