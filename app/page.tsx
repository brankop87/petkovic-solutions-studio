import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import ProofStrip from "@/components/home/ProofStrip";
import Faq from "@/components/home/Faq";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";
import { getLocale } from "@/lib/locale-server";
import { metaFor } from "@/lib/i18n-meta";
import { siteContent } from "@/data/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metaFor("/", locale, { description: siteContent[locale].hero.subtitle });
}

export default async function Home() {
  const locale = await getLocale();

  return (
    <main className="overflow-hidden">
      <Hero locale={locale} />
      <ProofStrip locale={locale} />
      <ProjectsPreview locale={locale} />
      <HowItWorks locale={locale} />
      <Pricing locale={locale} />
      <Faq locale={locale} />
      <CTA locale={locale} />
    </main>
  );
}
