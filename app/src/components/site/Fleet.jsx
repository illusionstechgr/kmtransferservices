import { Users, Briefcase, Snowflake, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

const images = ["images/fleet-1.jpg", "images/fleet-2.jpg", "images/fleet-3.jpg"];

export default function Fleet() {
  const { t } = useI18n();

  return (
    <section id="fleet" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="rule-accent" />
              <span className="kicker text-taupe">{t.fleet.kicker}</span>
            </div>
            <h2 className="font-heading text-4xl leading-[1.05] text-ink sm:text-5xl">
              {t.fleet.title}
              <br />
              <span className="italic text-taupe">{t.fleet.titleItalic}</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-taupe">
            {t.fleet.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.fleet.vehicles.map((v, i) => (
            <article key={i} className="group">
              <div className="relative overflow-hidden bg-ink/5">
                <img
                  src={images[i]}
                  alt={`${v.name} — private transfer vehicle in Mykonos`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-4 top-4 bg-bone/95 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-ink">
                  {v.tag}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-2xl text-ink">{v.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-taupe">{v.note}</p>
              <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-[12px] text-ink/70">
                <li className="flex items-center gap-2.5">
                  <Users className="h-3.5 w-3.5 text-steel" strokeWidth={1.5} /> {v.seats}
                </li>
                <li className="flex items-center gap-2.5">
                  <Briefcase className="h-3.5 w-3.5 text-steel" strokeWidth={1.5} /> {v.bags}
                </li>
                <li className="flex items-center gap-2.5">
                  <Snowflake className="h-3.5 w-3.5 text-steel" strokeWidth={1.5} /> {t.fleet.aircon}
                </li>
              </ul>
            </article>
          ))}
        </div>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="mt-14 inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11px] uppercase tracking-[0.24em] text-ink transition-colors hover:border-steel hover:text-steel"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {t.fleet.ask}
        </a>
      </div>
    </section>
  );
}