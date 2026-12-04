import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { pricing } from "@/data/pricing";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

export default function Pricing({ locale }: { locale: Locale }) {
  const content = pricing[locale];

  return (
    <section id="pricing" className="border-t border-[rgba(110,231,183,0.12)] bg-[#031a14] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_560px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">{content.eyebrow}</div>
            <h2 className="mt-4 max-w-[720px] text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              {content.title}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_380px] text-[17px] leading-7 text-[#bfd9ce]">{content.description}</p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {content.tiers.map((tier, index) => (
            <Reveal
              key={tier.name}
              direction="up"
              delay={index * 0.1}
              className={`relative flex h-full flex-col rounded-2xl p-8 ${
                tier.highlight
                  ? "border border-[rgba(110,231,183,0.55)] bg-[linear-gradient(150deg,rgba(16,185,129,0.22),rgba(16,185,129,0.05)_60%)] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
                  : "border border-[rgba(110,231,183,0.16)] bg-white/[0.025]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-[15px] font-bold text-white">{tier.name}</div>
                {tier.badge && (
                  <span className="rounded-full bg-[#6ee7b7] px-3 py-1 text-xs font-extrabold text-[#04211a]">{tier.badge}</span>
                )}
              </div>

              <div className="mt-5 text-[2.75rem] font-extrabold leading-none tracking-[-0.03em] text-white">{tier.price}</div>
              {tier.note && <div className="mt-2 text-sm text-[#93b8aa]">{tier.note}</div>}

              <p className="mt-5 text-base leading-7 text-[#bfd9ce]">{tier.tagline}</p>

              <ul className="mt-6 grid gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[15px] leading-6 text-white/90">
                    <span className="mt-1 shrink-0">
                      <CheckIcon />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  href={localePath(content.cta.href, locale)}
                  className={
                    tier.highlight
                      ? "inline-flex rounded-lg bg-white px-6 py-3.5 text-[15px] font-extrabold text-[#04211a] transition hover:bg-[#d1fae5]"
                      : "inline-flex rounded-lg border border-[rgba(110,231,183,0.35)] px-6 py-3.5 text-[15px] font-bold text-white transition hover:border-[#6ee7b7]"
                  }
                >
                  {content.cta.label}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 text-sm leading-6 text-[#93b8aa] sm:flex-row sm:items-center sm:justify-between">
          <span>{content.footnote}</span>
          <span>{content.currencyNote}</span>
        </div>
      </div>
    </section>
  );
}
