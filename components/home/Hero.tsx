import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { previewContactPath, siteContent } from "@/data/site";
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

export default function Hero({ locale }: { locale: Locale }) {
  const { hero } = siteContent[locale];

  return (
    <section className="relative isolate overflow-hidden bg-[#04211a] px-6 pb-28 pt-40 sm:px-8 lg:px-10 lg:pb-32 lg:pt-52">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {beams.map((style, index) => (
          <div key={index} className="absolute" style={style} />
        ))}
      </div>

      <Reveal direction="up" className="mx-auto max-w-[1200px]">
        <h1 className="max-w-[920px] text-[clamp(2.75rem,6.4vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
          {hero.titleTop}
          <br />
          <span className="text-[#6ee7b7]">{hero.titleAccent}</span>
        </h1>

        <p className="mt-8 max-w-[620px] text-lg leading-8 text-[#bfd9ce] sm:text-xl sm:leading-9">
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
    </section>
  );
}
