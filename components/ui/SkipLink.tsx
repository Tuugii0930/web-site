"use client";

import { useLocale } from "@/components/LocaleProvider";

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only fixed left-4 top-4 z-[70] bg-gold px-4 py-2 text-sm text-ink focus:not-sr-only"
    >
      {t.common.skipToContent}
    </a>
  );
}
