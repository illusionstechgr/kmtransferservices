import { Star } from "lucide-react";
import { useI18n } from "@/lib/i18n";

function Stars() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-steel text-steel" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const { t } = useI18n();

  return (
    <section id="reviews" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="rule-accent" />
              <span className="kicker text-taupe">{t.reviews.kicker}</span>
            </div>
            <h2 className="font-heading text-4xl leading-[1.05] text-ink sm:text-5xl">
              {t.reviews.title}
              <br />
              <span className="italic text-taupe">{t.reviews.titleItalic}</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 border border-ink/10 px-6 py-4">
            <p className="font-heading text-4xl leading-none text-ink">5.0</p>
            <div>
              <Stars />
              <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-taupe">
                {t.reviews.rating}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.reviews.items.map((r) => (
            <figure key={r.name} className="flex flex-col justify-between gap-8 bg-bone px-7 py-8">
              <div>
                <Stars />
                <blockquote className="mt-5 font-heading text-lg italic leading-relaxed text-ink/80">
                  “{r.text}”
                </blockquote>
              </div>
              <figcaption className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                <span className="block text-ink">{r.name}</span>
                <span className="mt-1 block">{r.origin}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}