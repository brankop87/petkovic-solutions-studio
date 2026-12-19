import Image from "next/image";
import { Locale } from "@/data/i18n";
import { featuredWork } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

// Pravi, zivi sajtovi (svetla sekcija). Prvi rad iz data/projects.ts ide velik, sa recenzijom;
// ostali kao manje kartice; ispod mala kutija "u izradi". Strana /projekti koristi WorkCards.
export default function ProjectsPreview({ locale }: { locale: Locale }) {
  const t = featuredWork[locale];
  const [main, ...rest] = t.items;

  return (
    <section id="work" className="bg-white px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0b6b52]">{t.eyebrow}</div>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0d1f1a]">
              {t.title}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_320px] text-[17px] leading-7 text-[#56685f]">{t.aside}</p>
        </div>

        <Reveal direction="up">
          <a
            href={main.href}
            target="_blank"
            rel="noreferrer"
            className="group mt-14 block overflow-hidden rounded-[22px] border border-[#e3ebe7] shadow-[0_30px_80px_rgba(4,33,26,0.12)]"
          >
            <div className="flex items-center gap-3 border-b border-[#e3ebe7] bg-[#f1f5f3] px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[#d5dfda]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d5dfda]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d5dfda]" />
              </span>
              <span className="truncate rounded-md border border-[#e3ebe7] bg-white px-3 py-0.5 text-xs text-[#56685f]">{main.domain}</span>
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src={main.image}
                alt={`${main.name} (${main.domain})`}
                fill
                className="object-cover object-top transition duration-500 group-hover:scale-[1.01]"
                sizes="(max-width: 1240px) 100vw, 1200px"
              />
            </div>
          </a>
        </Reveal>

        <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="text-[15px] font-bold text-[#0b6b52]">{main.meta}</div>
            <h3 className="mt-2 text-[clamp(1.75rem,3vw,2.375rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#0d1f1a]">
              {main.name}
            </h3>
            <p className="mt-3 text-[17px] leading-7 text-[#56685f]">{main.summary}</p>
            <a
              href={main.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#04211a] px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#0b3a2d]"
            >
              {t.visit} {main.domain} <span aria-hidden>↗</span>
            </a>
          </div>
          <div>
            <ul className="grid gap-3">
              {main.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-base font-medium leading-6 text-[#0d1f1a]">
                  <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#0b6b52]">
                    <CheckIcon color="#ffffff" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
            {main.review && (
              <figure className="mt-6 border-l-[3px] border-[#6ee7b7] py-1 pl-5">
                <blockquote className="text-[19px] font-semibold leading-[1.45] text-[#0d1f1a]">„{main.review.text}“</blockquote>
                <figcaption className="mt-2 text-sm text-[#56685f]">
                  {main.review.author}
                  {main.review.note ? ` · ${main.review.note}` : ""}
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {rest.length > 0 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20">
            {rest.map((item, index) => (
              <Reveal key={item.name} direction="up" delay={index * 0.08}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full overflow-hidden rounded-[18px] border border-[#e3ebe7] bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(4,33,26,0.1)]"
                >
                  <div className="relative aspect-[16/9]">
                    <Image src={item.image} alt={`${item.name} (${item.domain})`} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 590px" />
                  </div>
                  <div className="px-5 py-[18px]">
                    <div className="text-xl font-bold text-[#0d1f1a]">{item.name}</div>
                    <div className="text-[15px] text-[#56685f]">
                      {item.meta} · {item.domain}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}

        {t.inProgress.items.length > 0 && (
          <div className="mt-7 grid items-center gap-x-7 gap-y-3.5 rounded-[18px] border border-dashed border-[#c9d9d1] px-5 py-[18px] md:grid-cols-[auto_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#f59e0b] shadow-[0_0_0_4px_rgba(245,158,11,0.18)]" />
                <span className="font-bold text-[#0d1f1a]">{t.inProgress.title}</span>
              </div>
              <div className="mt-1 pl-5 text-[14.5px] text-[#56685f]">{t.inProgress.aside}</div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.inProgress.items.map((item) => (
                <li key={item.name} className="grid gap-0.5 rounded-xl bg-[#f3f7f5] px-3.5 py-3">
                  <span className="text-base font-bold text-[#0d1f1a]">{item.name}</span>
                  <span className="text-[13px] font-bold text-[#b45309]">{item.status}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
