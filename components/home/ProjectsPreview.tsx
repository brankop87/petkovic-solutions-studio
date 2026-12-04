import { Locale } from "@/data/i18n";
import { featuredWork } from "@/data/projects";
import WorkCards from "@/components/work/WorkCards";

// Pravi, zivi sajtovi odmah ispod hero-a: posetilac prvo vidi rad, pa cita proces.
export default function ProjectsPreview({ locale }: { locale: Locale }) {
  const t = featuredWork[locale];

  return (
    <section
      id="work"
      className="border-t border-[rgba(110,231,183,0.12)] bg-[#04211a] px-6 py-24 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[1_1_520px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#6ee7b7]">
              {t.eyebrow}
            </div>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              {t.title}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_320px] text-[17px] leading-7 text-[#bfd9ce]">{t.aside}</p>
        </div>

        <WorkCards locale={locale} className="mt-14" />
      </div>
    </section>
  );
}
