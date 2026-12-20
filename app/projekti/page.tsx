import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { metaFor } from "@/lib/i18n-meta";
import { localePath } from "@/data/i18n";
import { pages } from "@/data/pages";
import { estimateContactPath, siteContent } from "@/data/site";
import WorkCards from "@/components/work/WorkCards";
import { CheckIcon } from "@/components/home/Hero";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = pages[locale].work;
  return metaFor("/projekti", locale, { title: t.eyebrow, description: t.intro });
}

// Samo pravi, zivi radovi (isti kao na pocetnoj). Bez rezultata dok ih klijent ne potvrdi.
export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = pages[locale].work;
  const { howItWorks } = siteContent[locale];

  return (
    <section className="bg-[#04211a] px-6 pb-24 pt-36 sm:px-8 lg:px-10 lg:pb-28 lg:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">
              {t.eyebrow}
            </div>
            <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
              {t.title}
            </h1>
          </div>
          <p className="m-0 flex-[0_1_380px] text-[17px] leading-7 text-[#bfd9ce]">{t.intro}</p>
        </div>

        <WorkCards locale={locale} className="mt-14" />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[rgba(110,231,183,0.22)] bg-[linear-gradient(90deg,rgba(16,185,129,0.16),rgba(16,185,129,0.04))] px-[30px] py-[26px]">
          <div className="flex items-center gap-3 text-lg font-bold text-white">
            <CheckIcon />
            {howItWorks.promise}
          </div>
          <Link
            href={localePath(estimateContactPath, locale)}
            className="rounded-lg bg-white px-[26px] py-[15px] text-base font-extrabold text-[#04211a] transition hover:bg-[#d1fae5]"
          >
            {howItWorks.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
