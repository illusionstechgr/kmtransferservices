import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappLink, PHONE_DISPLAY } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "@/components/site/LanguageSwitcher";

const LOGO = "images/logo.png";

export default function SiteHeader() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = scrolled || open;

  const links = [
    { label: t.nav.fleet, href: "#fleet" },
    { label: t.nav.routes, href: "#routes" },
    { label: t.nav.why, href: "#why" },
    { label: t.nav.faq, href: "#faq" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        dark ? "bg-bone/95 backdrop-blur-md border-b border-ink/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={LOGO}
            alt="KM Transfer Services logo"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-white/20"
            width={40}
            height={40}
          />
          <span className="leading-tight">
            <span
              className={`block font-heading text-lg tracking-wide ${dark ? "text-ink" : "text-white"}`}
            >
              KM Transfer Services
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.3em] ${
                dark ? "text-taupe" : "text-white/60"
              }`}
            >
              Mykonos
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[11px] uppercase tracking-[0.26em] transition-colors ${
                dark ? "text-ink/70 hover:text-ink" : "text-white/75 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <LanguageSwitcher onDark={!dark} />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-silver px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink ring-1 ring-ink/10 transition-all hover:bg-silver/85"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t.nav.book}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`lg:hidden ${dark ? "text-ink" : "text-white"}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-bone px-5 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-ink/10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-4 font-heading text-2xl text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <LanguageSwitcher className="mt-5" />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-steel px-6 py-3.5 text-[11px] uppercase tracking-[0.24em] text-bone"
          >
            <MessageCircle className="h-4 w-4" /> {t.nav.bookWhatsapp}
          </a>
          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
            className="mt-3 block text-center text-xs tracking-[0.2em] text-taupe"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      )}
    </header>
  );
}