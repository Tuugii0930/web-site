"use client";

import { ArrowUp } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { HOTEL } from "@/lib/hotel-data";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-gold/15 px-6 py-14 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.12em]">THE CORPORATE</p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-luxe text-gold">
            Hotel · Convention Centre
          </p>
          <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
            {HOTEL.name}, {HOTEL.city}. {t.footer.note}
          </p>
          <p className="mt-2 text-xs text-muted/70">
            © {new Date().getFullYear()} · {t.footer.rights}
          </p>
        </div>
        <div className="flex items-center gap-8">
          <LanguageSwitcher />
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted hover:text-gold"
          >
            {t.footer.backToTop}
            <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
