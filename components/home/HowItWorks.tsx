import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { previewContactPath, siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

export default function HowItWorks({ locale }: { locale: Locale }) {
  const { howItWorks: t } = siteContent[locale];

  return (
    <section
      id="how"
      className="border-y border-[rgba(110,231,183,0.12)] bg-[#04211a] px-6 py-24 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">
              {t.eyebrow}
            </div>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              {t.titleTop}
              <br />
              {t.titleBottom}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_380px] text-[17px] leading-7 text-[#bfd9ce]">{t.aside}</p>
        </div>

        <ol className="mt-14 flex flex-wrap gap-5">
          {t.steps.map((step, index) => (
            <li key={step.title} className="min-w-0 flex-[1_1_280px]">
              <Reveal
                direction="up"
                delay={index * 0.1}
                className="h-full rounded-2xl border border-[rgba(110,231,183,0.16)] bg-white/[0.025] px-[30px] pb-[34px] pt-8"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(110,231,183,0.45)] bg-[rgba(16,185,129,0.12)] text-[17px] font-extrabold text-[#6ee7b7]">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#bfd9ce]">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[rgba(110,231,183,0.22)] bg-[linear-gradient(90deg,rgba(16,185,129,0.16),rgba(16,185,129,0.04))] px-[30px] py-[26px]">
          <div className="flex items-center gap-3 text-lg font-bold text-white">
            <CheckIcon />
            {t.promise}
          </div>
          <Link
            href={localePath(previewContactPath, locale)}
            className="rounded-lg bg-white px-[26px] py-[15px] text-base font-extrabold text-[#04211a] transition hover:bg-[#d1fae5]"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
