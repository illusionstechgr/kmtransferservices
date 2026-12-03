import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="why" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <img
            src="images/experience.jpg"
            alt="Little Venice in Mykonos at sunset"
            className="aspect-[4/5] w-full object-cover"
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute -bottom-6 -right-4 hidden bg-bone px-8 py-6 sm:block sm:-right-8">
            <p className="font-heading text-4xl text-ink">24/7</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-taupe">
              {t.why.badge}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="rule-accent" />
            <span className="kicker text-taupe">{t.why.kicker}</span>
          </div>
          <h2 className="font-heading text-4xl leading-[1.05] text-ink sm:text-5xl">
            {t.why.title}
            <br />
            <span className="italic text-taupe">{t.why.titleItalic}</span>
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink/65">
            {t.why.body}
          </p>

          <ul className="mt-9 space-y-4">
            {t.why.points.map((p) => (
              <li key={p} className="flex gap-4 border-b border-ink/10 pb-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-steel" strokeWidth={1.8} />
                <span className="text-[14px] leading-relaxed text-ink/75">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}