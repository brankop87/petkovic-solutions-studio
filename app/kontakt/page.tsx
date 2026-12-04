import type { Metadata } from "next";
import { getLocale } from "@/lib/locale-server";
import { metaFor } from "@/lib/i18n-meta";
import { contact, bookingUrl } from "@/data/site";
import { pages } from "@/data/pages";
import ContactForm from "@/components/contact/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = pages[locale].contact;
  return metaFor("/kontakt", locale, { title: t.eyebrow, description: t.lead });
}

type ContactPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const locale = await getLocale();
  const params = (await searchParams) ?? {};
  // ?tema=ponuda (npr. dugme na giveaway strani): ista forma i isti mejl,
  // samo tekst za nekoga ko tek trazi sajt umesto pregleda postojeceg.
  const variant =
    params.tema === "ponuda"
      ? pages[locale].contactQuote
      : params.tema === "preview"
        ? pages[locale].contactPreview
        : null;
  const t = variant ? { ...pages[locale].contact, ...variant } : pages[locale].contact;

  return (
    <section className="px-6 pb-20 pt-28 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="max-w-xl">
          <div className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
            {t.eyebrow}
          </div>

          <h1
            className="mt-4 text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.title}
          </h1>

          <p className="mt-8 text-base leading-8 text-[var(--muted)]">{t.lead}</p>

          {bookingUrl ? (
            <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-7">
              <div className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                {t.bookLabel}
              </div>

              <p className="mt-3 text-sm leading-7 text-[var(--muted-strong)]">{t.bookBody}</p>

              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-[#06110d] transition hover:bg-[var(--accent-hover)]"
              >
                {t.bookCta}
              </a>

              <p className="mt-4 text-xs leading-6 text-[var(--muted)]">{t.bookNote}</p>
            </div>
          ) : null}

          <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-7">
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              {t.directEmailLabel}
            </div>
            <a
              className="mt-3 block text-lg text-[var(--accent-strong)] transition hover:text-white"
              href={`mailto:${contact.email}`}
            >
              {contact.email}
            </a>

            <div className="mt-6 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              {t.helpsLabel}
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{t.helpsBody}</p>
          </div>
        </div>

        <ContactForm t={t} />
      </div>
    </section>
  );
}
