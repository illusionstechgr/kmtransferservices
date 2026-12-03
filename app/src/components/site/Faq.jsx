import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-5 pb-24 pt-8 sm:px-8 sm:pb-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="rule-accent" />
            <span className="kicker text-taupe">{t.faq.kicker}</span>
          </div>
          <h2 className="font-heading text-4xl leading-[1.05] text-ink sm:text-5xl">
            {t.faq.title}
            <br />
            <span className="italic text-taupe">{t.faq.titleItalic}</span>
          </h2>
          <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-taupe">
            {t.faq.intro}
          </p>
        </div>

        <div className="divide-y divide-ink/10 border-t border-ink/10">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-xl leading-snug text-ink sm:text-2xl">
                    {f.q}
                  </span>
                  {isOpen ? (
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-steel" />
                  ) : (
                    <Plus className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isOpen ? "max-h-72 pb-6 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="max-w-xl text-[14px] leading-relaxed text-ink/65">
                    {f.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}