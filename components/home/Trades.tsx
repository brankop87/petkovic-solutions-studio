import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";
import { BrowserShot, CheckIcon } from "@/components/home/Hero";

// Primer-sajtovi zive na demo poddomenu (noindex), nikad u public/ glavnog sajta.
const SAMPLE_HOST = "demo.petkovicsolutions.com";

// Za svaku od cetiri vrste posla: izmisljen primer-sajt (screenshot + link) i sta sajt radi.
// Dok nema vise pravih klijenata, ovo pokazuje kako bi izgledao bas njihov sajt.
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
          <p className="m-0 flex-[0_1_380px] text-[17px] leading-7 text-[#bfd9ce]">{t.aside}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.items.map((trade, index) => {
            const href = `https://${SAMPLE_HOST}/samples/${trade.sample.slug}`;
            return (
              <Reveal
                key={trade.name}
                direction="up"
                delay={(index % 2) * 0.08}
                className="flex h-full min-w-0 flex-col rounded-2xl border border-[rgba(110,231,183,0.16)] bg-[linear-gradient(160deg,rgba(16,185,129,0.1),rgba(255,255,255,0.02)_50%)] p-4 sm:p-5"
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl transition-transform duration-300 hover:-translate-y-1"
                  aria-label={`${t.sampleLink}: ${trade.sample.name}`}
                >
                  <BrowserShot
                    src={`/images/samples/sample-${trade.sample.slug}-2026-12b.jpg`}
                    alt={`${trade.sample.name}, ${t.sampleTag.toLowerCase()}`}
                    domain={`${SAMPLE_HOST}/samples/${trade.sample.slug}`}
                    sizes="(max-width: 768px) 92vw, 560px"
                  />
                </a>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-white">{trade.name}</h3>
                    <span className="rounded-full border border-[rgba(110,231,183,0.25)] px-3 py-1 text-xs font-bold text-[#6ee7b7]">
                      {t.sampleTag}: {trade.sample.name}
                    </span>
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
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 text-[15px] font-bold text-[#6ee7b7] hover:text-white"
                  >
                    {t.sampleLink} <span aria-hidden>↗</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
