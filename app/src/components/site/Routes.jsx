import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

export default function Routes() {
  const { t } = useI18n();

  return (
    <section id="routes" className="bg-ink px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="rule-silver" />
              <span className="kicker text-silver">{t.routes.kicker}</span>
            </div>
            <h2 className="font-heading text-4xl leading-[1.05] text-bone sm:text-5xl">
              {t.routes.title}
              <br />
              <span className="italic text-bone/60">{t.routes.titleItalic}</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-bone/55">
            {t.routes.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
          {t.routes.items.map((r) => (
            <a
              key={`${r.from}-${r.to}`}
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between gap-8 bg-ink px-7 py-8 transition-colors hover:bg-ink/60"
            >
              <ArrowUpRight className="h-4 w-4 text-silver transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-bone/65">
                  {r.from}
                </p>
                <h3 className="mt-2 font-heading text-2xl leading-snug text-bone">
                  {r.to}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-bone/50">
                  {r.note}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}