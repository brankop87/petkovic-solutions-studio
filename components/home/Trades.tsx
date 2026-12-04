import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

// Ista cetiri posla kao u hero-u, i sta sajt konkretno radi za svaki.
export default function Trades({ locale }: { locale: Locale }) {
  const t = siteContent[locale].trades;

  return (
    <section className="border-t border-[rgba(110,231,183,0.12)] bg-[#031a14] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">{t.eyebrow}</div>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              {t.title}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_320px] text-[17px] leading-7 text-[#bfd9ce]">{t.aside}</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {t.items.map((trade, index) => (
            <Reveal
              key={trade.name}
              direction="up"
              delay={(index % 2) * 0.08}
              className="h-full rounded-2xl border border-[rgba(110,231,183,0.16)] bg-[linear-gradient(140deg,rgba(16,185,129,0.12),rgba(255,255,255,0.02)_55%)] p-7 sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-white">{trade.name}</h3>
                <span className="text-sm font-bold tabular-nums text-[#6ee7b7]/70">0{index + 1}</span>
              </div>
              <ul className="mt-5 grid gap-3">
                {trade.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-6 text-[#d6ebe2]">
                    <span className="mt-1 shrink-0">
                      <CheckIcon />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
