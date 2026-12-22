import Link from "next/link";
import { Locale, localePath } from "@/data/i18n";
import { pricing } from "@/data/pricing";
import Reveal from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/home/Hero";

// Tamna sekcija; istaknuti (srednji) paket je beo i izdignut, da oko odmah padne na njega.
// Ispod: dve manje kartice za mesecno odrzavanje, dodatne usluge (cipovi), pa sitna slova sta nije ukljuceno (Cenovnik V1).
export default function Pricing({ locale }: { locale: Locale }) {
  const content = pricing[locale];

  return (
    <section id="pricing" className="bg-[#04211a] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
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

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {content.tiers.map((tier, index) => {
            const hl = !!tier.highlight;
            return (
              <Reveal
                key={tier.name}
                direction="up"
                delay={index * 0.1}
                className={`flex h-full flex-col rounded-[22px] p-8 ${
                  hl
                    ? "bg-white text-[#0d1f1a] shadow-[0_40px_100px_rgba(0,0,0,0.35)] lg:-translate-y-3.5"
                    : "border border-[rgba(167,243,208,0.18)] bg-white/[0.03] text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[15px] font-bold">{tier.name}</div>
                  {tier.badge && (
                    <span className="rounded-full bg-[#6ee7b7] px-3 py-1 text-xs font-extrabold text-[#04211a]">{tier.badge}</span>
                  )}
                </div>

                <div className="mt-5 text-[clamp(2.5rem,4.2vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">{tier.price}</div>
                {tier.note && <div className={`mt-2 text-sm ${hl ? "text-[#56685f]" : "text-[#9fc2b4]"}`}>{tier.note}</div>}

                <p className={`mt-4 text-base leading-7 ${hl ? "text-[#56685f]" : "text-[#bfd9ce]"}`}>{tier.tagline}</p>

                {tier.gift && (
                  <div className="mt-4 rounded-[10px] bg-[rgba(110,231,183,0.12)] px-3 py-2.5 text-[14.5px] font-semibold text-[#a7f3d0]">
                    {tier.gift}
                  </div>
                )}

                <ul className="mt-6 grid gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className={`flex items-start gap-3 text-[15px] leading-6 ${hl ? "text-[#0d1f1a]" : "text-white/90"}`}>
                      <span className="mt-1 shrink-0">
                        <CheckIcon color={hl ? "#0b6b52" : "#6ee7b7"} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={localePath(content.cta.href, locale)}
                    className={
                      hl
                        ? "flex justify-center rounded-xl bg-[#04211a] px-6 py-3.5 text-[15px] font-extrabold text-white transition hover:bg-[#0b3a2d]"
                        : "flex justify-center rounded-xl border border-[rgba(167,243,208,0.35)] px-6 py-3.5 text-[15px] font-bold text-white transition hover:border-[#6ee7b7]"
                    }
                  >
                    {content.cta.label}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mx-auto mt-16 max-w-[920px]">
          <h3 className="m-0 text-center text-[clamp(1.35rem,2.4vw,1.7rem)] font-extrabold tracking-[-0.02em] text-white">
            {content.careTitle}
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {content.care.map((plan) => (
              <div key={plan.name} className="rounded-[18px] border border-[rgba(167,243,208,0.18)] bg-white/[0.03] p-6 text-white">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="text-[15px] font-bold">{plan.name}</div>
                  <div className="text-[1.6rem] font-extrabold leading-none tracking-[-0.02em]">{plan.price}</div>
                </div>
                <p className="mt-3 text-[15px] leading-6 text-[#bfd9ce]">{plan.tagline}</p>
                <ul className="mt-4 grid gap-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[14.5px] leading-6 text-white/90">
                      <span className="mt-1 shrink-0">
                        <CheckIcon color="#6ee7b7" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[920px] rounded-[18px] border border-[rgba(167,243,208,0.18)] bg-white/[0.03] px-6 py-5 text-center">
          <div className="text-[15.5px] font-bold text-white">{content.addonsLabel}</div>
          <div className="mt-3 flex flex-wrap justify-center gap-2.5">
            {content.addons.map((addon) => (
              <span
                key={addon}
                className="rounded-full border border-[rgba(167,243,208,0.25)] px-3.5 py-1.5 text-[14.5px] font-semibold text-[#a7f3d0]"
              >
                {addon}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-[820px] gap-1.5 text-center text-[13.5px] leading-6 text-[#93b8aa]">
          {content.notes.map((note) => (
            <p key={note} className="m-0">
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
