"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";

const LINKS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "rooms", key: "rooms" },
  { id: "dining", key: "dining" },
  { id: "facilities", key: "facilities" },
  { id: "events", key: "events" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const { t } = useLocale();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open
          ? "border-b border-gold/10 bg-ink/85 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-6 md:h-20 md:px-12">
        <a href="#home" className="leading-none" aria-label="The Corporate Hotel">
          <span className="block font-serif text-xl tracking-[0.12em] md:text-2xl">
            THE CORPORATE
          </span>
          <span className="mt-1 block text-[0.55rem] uppercase tracking-luxe text-gold">
            Hotel · Convention Centre
          </span>
        </a>

        <nav aria-label={t.nav.primaryNav} className="hidden items-center gap-7 xl:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={cn(
                "relative py-1 text-[0.7rem] uppercase tracking-[0.2em] transition-colors",
                active === l.id ? "text-gold" : "text-ivory/80 hover:text-ivory",
              )}
            >
              {t.nav[l.key]}
              {active === l.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LanguageSwitcher className="hidden sm:flex" />
          <Button href="#contact" className="hidden !px-5 !py-2.5 sm:inline-flex">
            {t.nav.bookNow}
          </Button>
          <button
            type="button"
            className="p-2 text-ivory xl:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100svh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto xl:hidden"
          >
            <nav aria-label={t.nav.primaryNav} className="flex flex-col gap-1 px-6 pb-10 pt-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="border-b border-gold/10 py-4 font-serif text-3xl font-light"
                >
                  {t.nav[l.key]}
                </motion.a>
              ))}
              <div className="mt-8 flex items-center justify-between">
                <LanguageSwitcher />
                <Button href="#contact" onClick={() => setOpen(false)}>
                  {t.nav.bookNow}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
