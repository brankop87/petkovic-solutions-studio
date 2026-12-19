import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";

// Svetla sekcija izmedju radova i cena: tri koraka, bez kartica, samo linija iznad svakog.
export default function HowItWorks({ locale }: { locale: Locale }) {
  const { howItWorks: t } = siteContent[locale];

  return (
    <section id="how" className="bg-[#f3f7f5] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0b6b52]">{t.eyebrow}</div>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0d1f1a]">
              {t.titleTop}
              <br />
              {t.titleBottom}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_380px] text-[17px] leading-7 text-[#56685f]">{t.aside}</p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {t.steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <Reveal direction="up" delay={index * 0.1} className="h-full border-t-[3px] border-[#04211a] pt-5">
                <div className="text-[15px] font-extrabold text-[#0b6b52]">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#0d1f1a]">{step.title}</h3>
                <p className="mt-2.5 text-base leading-7 text-[#56685f]">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
