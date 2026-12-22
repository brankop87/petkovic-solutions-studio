# PETKOVIC SOLUTIONS — PROJECT MAP

> Ažurirano: 2026-12-04. Odražava stvarno stanje repo-a. Za „gde sam stao / šta dalje" vidi **[STATUS.md](STATUS.md)** (sidro).

## STATUS
- **LIVE** na https://petkovicsolutions.com (EN) i https://petkovicsolutions.com/sr (SR)
- Kod: `C:\2026\Projects\Petkovic Solutions`
- Deploy: push na GitHub `main` (`brankop87/petkovic-solutions-studio`) → **Vercel auto-deploy** (Hobby, nalog „Branko's projects")

---

## STACK
- **Next.js 15** (App Router) + React 18
- **Tailwind CSS** 3.4
- **Framer Motion** — nav/chatbot + scroll-reveal animacije (`components/motion/Reveal.tsx`)
- Fontovi (next/font): **Playfair Display** (serif, naslovi) + **Manrope** (sans, telo), oba sa `latin-ext` (srpski znakovi)
- **Resend** — jedini backend (kontakt forma, `app/api/contact`)
- **Vercel** deploy; 5 bezbednosnih HTTP headera u `next.config.mjs`

> Nema CMS-a ni baze. Sanity/Supabase/nodemailer/Anthropic SDK izbačeni 2026-09-20 (ništa ih nije koristilo).

---

## DVOJEZIČNOST (EN primaran + SR na `/sr`)
- **EN na rootu** (`/`, `/onama`…), **SR pod `/sr`** (`/sr`, `/sr/onama`…). Zasebni URL-ovi → Google indeksira oba jezika.
- `middleware.ts` čita putanju → postavlja `x-locale` header.
- `lib/locale-server.ts getLocale()` (server) čita taj header → root layout renderuje `<html lang>`.
- `components/i18n/LocaleProvider.tsx` (client) izvlači jezik iz `usePathname()`; `LanguageSwitcher` **menja URL** (`/onama` ↔ `/sr/onama`).
- `data/i18n.ts localePath()` lokalizuje sve interne linkove.
- Svaka strana: `generateMetadata` → `lib/i18n-meta.ts metaFor()` daje canonical + **hreflang** (en/sr/x-default) + lokalizovan OG/Twitter.
- `app/sr/**` su **tanki re-export fajlovi** iste komponente (getLocale vrati „sr" preko headera).

---

## FOLDER STRUCTURE
```
middleware.ts            postavlja x-locale iz putanje
next.config.mjs          security headeri

app/
  page.tsx               homepage (EN)         sr/page.tsx            homepage (SR, re-export)
  onama/ usluge/         podstranice (EN)      sr/onama/ sr/usluge/   (SR, re-export)
  projekti/ kontakt/                           sr/projekti/ sr/kontakt/
  api/contact/route.ts   slanje mejla (escape + validacija + honeypot + rate limit)
  layout.tsx             root layout + <html lang> + SEO metadata
  robots.ts  sitemap.ts  (/robots.txt, /sitemap.xml sa hreflang alternativama)
  opengraph-image.tsx    OG slika 1200×630 (EN); sr/opengraph-image.tsx (SR), oba preko lib/og-home.tsx
  sr/giveaway/           Black Friday giveaway 2026, završena verzija (samo SR, nije u nav/sitemap)
  globals.css            design tokeni (CSS varijable)

components/
  home/                  Hero (+ kolaž primer-sajtova i recenzija), ProofStrip, ProjectsPreview, HowItWorks, Pricing, Faq, CTA
  work/WorkCards         kartice pravih radova (početna + /projekti)
  layout/                Navbar, Footer, SiteChrome, LanguageSwitcher
  contact/ContactForm    client deo kontakt strane
  i18n/LocaleProvider     client locale kontekst (iz usePathname)
  motion/Reveal           scroll-reveal wrapper (Framer, reduced-motion safe)
  ChatbotWidget.tsx       plutajući chat (desno dole)

data/  (sav tekst je Record<Locale, ...> — EN + SR)
  site.ts     hero, includes (šta dobijaš), trades (4 niše), howItWorks, faq, cta; estimateContactPath; brand/contact/siteUrl
  projects.ts featuredWork: samo pravi, živi radovi (početna + /projekti)
  giveaway.ts tekst giveaway strane (SR)
  services.ts 3 usluge + servicesLabels
  pricing.ts  Cenovnik V1: Starter / Business / Premium, EN (USD) / SR (EUR), dodaci + sitna slova
  pages.ts    tekst podstranica (onama/usluge/projekti/kontakt)
  chatbot.ts  tok chatbota (budžeti $ / €)
  i18n.ts     Locale tip, nav, ui stringovi, localePath()

lib/
  locale-server.ts  getLocale() — čita x-locale header (server)
  i18n-meta.ts      metaFor() — canonical + hreflang + OG po jeziku
```

---

## HOMEPAGE STRUCTURE
`app/page.tsx` čita `getLocale()` i renderuje sa `locale` propom:
1. Hero, tamno: besplatna procena (cena unapred), Markova recenzija ispod dugmeta, kolaž IZMIŠLJENIH primer-sajtova (Serenity Spa napred, berbernica i salon iza) i dugmići za delatnosti ka `demo.petkovicsolutions.com` (`siteContent.trades`) → 2. ProofStrip, svetla traka (`siteContent.proof`) → 3. ProjectsPreview `#work`, svetlo: prvi rad iz `data/projects.ts` velik sa recenzijom (MiniČinke), ostali kao kartice, plus kutija "Trenutno u izradi" (`inProgress`) → 4. HowItWorks `#how`, svetlo → 5. Pricing `#pricing`, tamno: 3 paketa, srednji beo i izdignut, red dodataka → 6. Faq `#faq`, svetlo → 7. CTA, tamno. Pravilo: svaka stvar se pojavljuje samo jednom (primeri gore, pravi radovi u sredini).

Sva glavna dugmad vode na `/kontakt` (`estimateContactPath`): podrazumevana verzija je „besplatna procena“. `?tema=ponuda` (giveaway) ima svoj tekst; stari `?tema=preview` pada na podrazumevanu.

`SiteChrome` dodaje Navbar + Footer + ChatbotWidget na sve rute.

---

## PRAVILA (CRITICAL)
1. **NEMA hardkodovanog teksta** u komponentama — sve kroz `data/` fajlove, i to `Record<Locale, …>` (EN + SR).
2. Interni linkovi uvek kroz `localePath(href, locale)` (da rade i na `/sr`).
3. Nova strana → dodati i `app/sr/<ruta>/page.tsx` re-export + `generateMetadata` sa `metaFor()`.
4. `app/` je routing sloj; UI logika u `components/`.
5. **Sve u `app/` i `public/` je JAVNO čim se deploy-uje** — pre deploya pogledati rute iz `npm run build`.

---

## PORTFOLIO (data/projects.ts)
Samo pravi, živi sajtovi: **Noor Beauty Center** (noorbeauty.rs, klijent) · **The Cannon** (cannonculture.com, naš projekat).
Slike: `public/images/projects/*.jpg`, snimci živih sajtova 1600×1000; kad se osveže, fajl dobija NOVO ime (keš slika ide po imenu).
- Bez rezultata, brojki i citata dok ih klijent ne potvrdi.
- Marko Prevoznik se ne prikazuje (posao nije registrovan).
- Demoi za prospekte idu na demo.petkovicsolutions.com (repo Petkovic Demos), **nikad** u `public/` ovog sajta. Stari `public/demos/` obrisan 2026-12-04.

---

## POZICIONIRANJE
- **Dvojezičan**, EN primaran + SR prekidač. Market-neutral (skinuto tvrdo „US").
- Ponuda (od 2026-12-21): **besplatna procena** → paket po Cenovniku V1 → 50% avans, ostatak pri objavi → održavanje.
- Niše u hero-u: berbernice, saloni, čišćenje, auto-servisi.
- Cene: vidi `data/pricing.ts` i `Petkovic OPS/Cenovnik-V1-za-sajt.md`. SR od 400 € / 750 € / 2.000 €, US from $700 / $1,400 / $3,500; održavanje u dva paketa: Osnovno 25 €/mes / $100/mo i Plus 50 €/mes / $199/mo (US nikad ispod $100). Minimum: US $700, SR 400 €.

---

## DEPLOY FLOW
```powershell
# lokalno (Node 24 CA bug — vidi node-ca-workaround)
$env:NODE_OPTIONS="--no-use-system-ca"; npm run dev
```
```bash
git push        # main → Vercel auto-deploy
```
Proces: rad na grani → push → Vercel preview URL → provera → merge u `main` → produkcija.

---

## VAN OVOG PROJEKTA
- **Petković Gym** (petkovic-gym.vercel.app) — poseban proizvod (fitness tracker, Google login). Nije klijentski rad; ne ide u portfolio dok ne sazri.
