"use client";

import { useLocale } from "@/components/LocaleProvider";
import { LOCALES } from "@/locales";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center text-[0.7rem] tracking-[0.2em]", className)}
    >
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className="mx-2 text-muted/50" aria-hidden>/</span>}
          <button
            type="button"
            lang={code}
            aria-pressed={locale === code}
            onClick={() => setLocale(code)}
            className={cn(
              "uppercase transition-colors",
              locale === code ? "text-gold" : "text-muted hover:text-ivory",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}
