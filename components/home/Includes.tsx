import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";
import Reveal from "@/components/motion/Reveal";

// Ikonice (Feather, MIT), istim redom kao stavke u data/site.ts -> includes.items.
const icons: React.ReactNode[] = [
  <><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>,
  <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
  <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />,
];

// Sta svaki sajt ima. Konkretne stvari umesto opstih usluga, jer jos nemamo
// klijente cije rezultate bismo pokazali.
export default function Includes({ locale }: { locale: Locale }) {
  const t = siteContent[locale].includes;

  return (
    <section id="services" className="border-t border-[rgba(110,231,183,0.12)] bg-[#04211a] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_560px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">{t.eyebrow}</div>
            <h2 className="mt-4 max-w-[760px] text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              {t.title}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_320px] text-[17px] leading-7 text-[#bfd9ce]">{t.aside}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => (
            <li key={item.title}>
              <Reveal direction="up" delay={(index % 4) * 0.06} className="h-full rounded-2xl border border-[rgba(110,231,183,0.14)] bg-white/[0.025] p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(110,231,183,0.3)] bg-[rgba(16,185,129,0.1)]">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {icons[index]}
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-[-0.01em] text-white">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[#bfd9ce]">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
