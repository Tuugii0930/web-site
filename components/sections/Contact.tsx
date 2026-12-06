"use client";

import { ExternalLink, MapPin, Phone } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOTEL } from "@/lib/hotel-data";

export function Contact() {
  const { t } = useLocale();

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <div className="mx-auto max-w-[1300px]">
        <SectionHeading id="contact-title" eyebrow={t.contact.eyebrow} title={t.contact.title} />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <dl className="space-y-8">
              <div className="flex gap-4">
                <MapPin size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <dt className="eyebrow">{t.contact.addressLabel}</dt>
                  <dd className="mt-2 text-lg">{t.contact.address}</dd>
                  <dd className="mt-2 text-xs text-muted">{t.contact.addressNote}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <dt className="eyebrow">{t.contact.phoneLabel}</dt>
                  <dd className="mt-2 text-lg text-muted">{t.contact.phoneValue}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <ExternalLink size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <dt className="eyebrow">{t.contact.websiteLabel}</dt>
                  <dd className="mt-2 text-lg">
                    <a
                      href={HOTEL.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold/50 underline-offset-4 hover:text-gold"
                    >
                      corporatehotel.mn
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-10 border border-gold/20 p-6">
              <h3 className="font-serif text-2xl font-light">{t.contact.bookingTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.contact.bookingNote}</p>
              <div className="mt-6">
                <Button href={HOTEL.officialUrl} external>
                  {t.contact.openOfficial}
                  <ExternalLink size={14} aria-hidden />
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full min-h-[360px] flex-col justify-between border border-gold/15 bg-[radial-gradient(circle_at_70%_30%,rgba(214,189,136,0.12),transparent_55%),linear-gradient(135deg,#11151b,#0b0e13)] p-8">
              <div>
                <p className="eyebrow">{t.contact.mapTitle}</p>
                <p className="mt-4 max-w-sm text-sm text-muted">{t.contact.mapNote}</p>
              </div>
              <div>
                <MapPin size={40} className="mb-6 text-gold/70" aria-hidden />
                <Button href={HOTEL.mapSearchUrl} external variant="ghost">
                  {t.contact.openMap}
                  <ExternalLink size={14} aria-hidden />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
