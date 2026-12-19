import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";

// Cesta pitanja kao <details>: radi bez JavaScript-a i Google vidi ceo tekst.
export default function Faq({ locale }: { locale: Locale }) {
  const t = siteContent[locale].faq;

  return (
    <section id="faq" className="bg-white px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0b6b52]">{t.eyebrow}</div>
          <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0d1f1a]">
            {t.title}
          </h2>
        </div>

        <div className="divide-y divide-[#e3ebe7] border-y border-[#e3ebe7]">
          {t.items.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold text-[#0d1f1a] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9d9d1] text-[#0b6b52] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-14 text-base leading-7 text-[#56685f]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
