import { MessageCircle, ArrowDown } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

const HERO = "images/hero.jpg";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="relative min-h-[92vh] w-full overflow-hidden bg-ink">
      <img
        src={HERO}
        alt="Black luxury minivan on a whitewashed Mykonos lane at golden hour"
        className="absolute inset-0 h-full w-full object-cover"
        width={1280}
        height={720}
        loading="eager"
        decoding="async"
        fetchpriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/45 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-[1400px] flex-col justify-end px-5 pb-20 pt-32 sm:px-8 sm:pb-28">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-4">
            <span className="rule-silver" />
            <span className="kicker text-silver">{t.hero.kicker}</span>
          </div>

          <h1 className="font-heading text-[2.7rem] leading-[1.02] tracking-[-0.01em] text-white sm:text-6xl lg:text-[5.2rem]">
            {t.hero.title1}
            <br />
            <span className="italic text-silver/90">{t.hero.title2}</span>
          </h1>

          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            {t.hero.body}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-silver px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ink transition-all hover:-translate-y-0.5 hover:bg-silver/90"
            >
              <MessageCircle className="h-4 w-4" />
              {t.hero.ctaWhatsapp}
            </a>
            <a
              href="#fleet"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-white/85 transition-colors hover:border-white/60 hover:text-white"
            >
              {t.hero.ctaFleet}
            </a>
          </div>

          <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-white/45">
            {t.hero.note}
          </p>
        </div>

        <a
          href="#book"
          className="mt-14 hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-white lg:flex"
        >
          <ArrowDown className="h-4 w-4" />
          {t.hero.scroll}
        </a>
      </div>
    </section>
  );
}