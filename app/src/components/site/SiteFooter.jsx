import { MessageCircle, Phone, MapPin, Clock, Mail } from "lucide-react";
import { whatsappLink, PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

const LOGO = "images/logo.png";

const CREDIT_URL = "https://kl666v.github.io/illusions.tech/";

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="bg-bone px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto max-w-[1400px] border-t border-ink/10 pt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="kicker text-taupe">{t.footer.kicker}</p>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-4 block font-heading text-[2.1rem] leading-none tracking-[-0.01em] text-ink transition-colors hover:text-steel sm:text-5xl"
            >
              {PHONE_DISPLAY}
            </a>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-steel px-7 py-3.5 text-[11px] uppercase tracking-[0.24em] text-bone transition-colors hover:bg-steel/90"
              >
                <MessageCircle className="h-4 w-4" /> {t.footer.whatsapp}
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/20 px-7 py-3.5 text-[11px] uppercase tracking-[0.24em] text-ink transition-colors hover:border-steel hover:text-steel"
              >
                <Phone className="h-4 w-4" /> {t.footer.call}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <MapPin className="h-4 w-4 text-steel" strokeWidth={1.5} />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-taupe">
                {t.footer.basedIn}
              </p>
              <p className="mt-1 text-[14px] text-ink">{t.footer.location}</p>
            </div>
            <div>
              <Clock className="h-4 w-4 text-steel" strokeWidth={1.5} />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-taupe">
                {t.footer.hours}
              </p>
              <p className="mt-1 text-[14px] text-ink">{t.footer.hoursValue}</p>
            </div>
            <div>
              <Mail className="h-4 w-4 text-steel" strokeWidth={1.5} />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-taupe">
                {t.footer.email}
              </p>
              <a
                href="mailto:mkostas846@gmail.com"
                className="mt-1 block break-all text-[13px] text-ink transition-colors hover:text-steel"
              >
                mkostas846@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src={LOGO}
              alt="KM Transfer Services logo"
              className="h-8 w-8 rounded-full object-cover"
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
            />
            <span className="text-[10px] uppercase tracking-[0.26em] text-taupe">
              {t.footer.tagline}
            </span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-taupe sm:text-right">
            <p>
              {t.footer.poweredBy}{" "}
              <a
                href={CREDIT_URL}
                target="_blank"
                rel="noreferrer"
                className="text-ink/70 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-steel hover:decoration-steel"
              >
                Illusions Tech
              </a>
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} KM Transfer Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}