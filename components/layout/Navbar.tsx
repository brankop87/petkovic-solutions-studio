"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/components/i18n/LocaleProvider";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { nav, ui, localePath } from "@/data/i18n";
import { estimateContactPath } from "@/data/site";

export default function Navbar() {
  const { locale } = useLocale();
  const strings = ui[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCompactLogo, setShowCompactLogo] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowCompactLogo(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[var(--line)] bg-[#04211a]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link href={localePath("/", locale)} className="flex items-center leading-none">
          <AnimatePresence mode="wait">
            <motion.span
              key={showCompactLogo ? "compact" : "full"}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22 }}
              className="block text-sm leading-none tracking-tight text-white sm:text-base"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {showCompactLogo ? (
                "PS"
              ) : (
                <>
                  Petkovic <span className="text-[var(--accent)]">Solutions</span>
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={localePath(link.href, locale)}
              className="text-sm text-[var(--muted-strong)] transition hover:text-white"
            >
              {link[locale]}
            </Link>
          ))}

          <LanguageSwitcher />

          <Link
            href={localePath(estimateContactPath, locale)}
            className="rounded-full border border-[var(--line)] bg-white/[0.04] px-5 py-2 text-sm text-white transition hover:border-[var(--accent)] hover:bg-[rgba(24,160,106,0.12)] hover:text-[var(--accent-strong)]"
          >
            {strings.navCta}
          </Link>
        </div>

        <button
          className="text-2xl text-white md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={strings.openMenu}
        >
          {menuOpen ? "x" : "="}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--line)] bg-[#0c1216] px-6 py-5 md:hidden"
          >
            <div className="space-y-4">
              {nav.map((link) => (
                <Link
                  key={link.href}
                  href={localePath(link.href, locale)}
                  onClick={() => setMenuOpen(false)}
                  className="block text-base text-[var(--muted-strong)] transition hover:text-white"
                >
                  {link[locale]}
                </Link>
              ))}

              <div className="pt-1">
                <LanguageSwitcher />
              </div>

              <Link
                href={localePath(estimateContactPath, locale)}
                onClick={() => setMenuOpen(false)}
                className="mt-4 block rounded-full border border-[var(--line)] bg-white/[0.04] px-5 py-3 text-center text-sm text-white transition hover:border-[var(--accent)] hover:bg-[rgba(24,160,106,0.12)]"
              >
                {strings.navCta}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
