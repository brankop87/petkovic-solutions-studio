import { Locale } from "@/data/i18n";
import { siteContent } from "@/data/site";
import { CheckIcon } from "@/components/home/Hero";

// Svetla traka odmah ispod tamnog hero-a: kratki dokazi i prelaz na svetli deo strane.
export default function ProofStrip({ locale }: { locale: Locale }) {
  const items = siteContent[locale].proof;

  return (
    <div className="border-b border-[#d6ece0] bg-[#e9f6ef] px-6 sm:px-8 lg:px-10">
      <ul className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-7 gap-y-3 py-5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[15.5px] font-semibold text-[#123b2f]">
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#0b6b52]">
              <CheckIcon color="#ffffff" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
