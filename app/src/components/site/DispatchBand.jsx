import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { whatsappLink, PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

export default function DispatchBand() {
  const { t } = useI18n();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return (
    <section className="relative bg-ink px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="kicker text-silver">{t.dispatch.kicker}</p>
            <p className="mt-3 font-heading text-6xl tabular-nums text-bone sm:text-7xl">
              {time}
            </p>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-bone/50">
              {t.dispatch.body}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-silver px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ink transition-all hover:bg-silver/85"
            >
              <MessageCircle className="h-4 w-4" />
              {t.dispatch.whatsapp}
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-bone/25 px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-bone/85 transition-colors hover:border-bone/60 hover:text-bone"
            >
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}