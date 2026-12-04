import Image from "next/image";
import { Locale } from "@/data/i18n";
import { featuredWork } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

// Pravi radovi, isti na pocetnoj i na /projekti: svaki u svom redu, slika
// naizmenicno levo/desno. Pored slike samo proverljive cinjenice, bez rezultata.
// Slike su snimci zivih sajtova (1600x1000). Kad ih osvezis, daj fajlu NOVO ime
// (npr. -2027-03.jpg): Next/Vercel kesiraju optimizovanu sliku po imenu.
export default function WorkCards({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = featuredWork[locale];

  return (
    <div className={`grid gap-20 lg:gap-24 ${className}`}>
      {t.items.map((item, index) => (
        <Reveal key={item.name} direction="up">
          <article className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`group block overflow-hidden rounded-2xl border border-[rgba(110,231,183,0.16)] bg-[#0b1511] shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition duration-300 hover:border-[rgba(110,231,183,0.5)] ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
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
                  sizes="(max-width: 1024px) 100vw, 680px"
                />
              </div>
            </a>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
                <span className="rounded-full border border-[rgba(110,231,183,0.35)] bg-[rgba(16,185,129,0.12)] px-3 py-1 font-bold text-[#6ee7b7]">
                  {item.kind}
                </span>
                <span className="text-[#93b8aa]">{item.meta}</span>
              </div>
              <h3 className="mt-5 text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold leading-tight tracking-[-0.025em] text-white">
                {item.name}
              </h3>
              <p className="mt-3 text-[17px] leading-7 text-[#bfd9ce]">{item.summary}</p>
              <ul className="mt-6 grid gap-3">
                {item.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 text-[15px] leading-6 text-white/90">
                    <span className="mt-1 shrink-0">
                      <CheckIcon />
                    </span>
                    {fact}
                  </li>
                ))}
              </ul>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-lg border border-[rgba(110,231,183,0.35)] px-5 py-3 text-[15px] font-bold text-white transition hover:border-[#6ee7b7] hover:text-[#6ee7b7]"
              >
                {t.visit} {item.domain}
                <span aria-hidden className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
