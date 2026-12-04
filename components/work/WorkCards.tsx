import Image from "next/image";
import { Locale } from "@/data/i18n";
import { featuredWork } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";

// Kartice pravih radova, iste na pocetnoj i na /projekti.
// Slike su snimci zivih sajtova (1600x1000). Kad ih osvezis, daj fajlu NOVO ime
// (npr. -2027-03.jpg): Next/Vercel kesiraju optimizovanu sliku po imenu.
export default function WorkCards({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = featuredWork[locale];

  return (
    <div className={`grid gap-6 lg:grid-cols-2 ${className}`}>
      {t.items.map((item, index) => (
        <Reveal key={item.name} direction="up" delay={index * 0.12} className="h-full">
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(110,231,183,0.16)] bg-white/[0.025] transition duration-300 hover:border-[rgba(110,231,183,0.5)]"
          >
            {/* okvir browsera, da se odmah vidi da je ovo pravi sajt */}
            <div className="flex items-center gap-3 border-b border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="mx-auto truncate rounded-md bg-white/[0.06] px-4 py-1 text-xs text-[#93b8aa]">
                {item.domain}
              </span>
              <span className="w-[42px]" aria-hidden />
            </div>

            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={item.image}
                alt={`${item.name} (${item.domain})`}
                fill
                className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>

            <div className="flex flex-1 flex-wrap items-end justify-between gap-x-6 gap-y-4 px-[30px] pb-8 pt-7">
              <div className="min-w-0 flex-[1_1_260px]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
                  <span className="rounded-full border border-[rgba(110,231,183,0.35)] bg-[rgba(16,185,129,0.12)] px-3 py-1 font-bold text-[#6ee7b7]">
                    {item.kind}
                  </span>
                  <span className="text-[#93b8aa]">{item.meta}</span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-white">{item.name}</h3>
                <p className="mt-2 text-base leading-7 text-[#bfd9ce]">{item.summary}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-base font-bold text-white transition group-hover:text-[#6ee7b7]">
                {t.visit}
                <span aria-hidden className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
