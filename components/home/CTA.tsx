import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { previewContactPath, siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

export default function CTA({ locale }: { locale: Locale }) {
  const { cta, hero } = siteContent[locale];

  return (
    <section id="contact" className="border-t border-[rgba(110,231,183,0.12)] bg-[#04211a] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <Reveal
        direction="up"
        className="relative mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-[rgba(110,231,183,0.3)] bg-[radial-gradient(circle_at_85%_0%,rgba(16,185,129,0.35),rgba(16,185,129,0.06)_45%,rgba(4,33,26,0)_70%)] px-8 py-14 sm:px-14 sm:py-16"
      >
        <div className="max-w-[760px]">
          <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">{cta.eyebrow}</div>
          <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
            {cta.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#bfd9ce]">{cta.description}</p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link
            href={localePath(previewContactPath, locale)}
            className="rounded-lg bg-white px-7 py-4 text-base font-extrabold text-[#04211a] transition hover:bg-[#d1fae5]"
          >
            {cta.primaryCta}
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-[#93b8aa]">
            {hero.checks.map((check) => (
              <li key={check} className="inline-flex items-center gap-2">
                <CheckIcon />
                {check}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
