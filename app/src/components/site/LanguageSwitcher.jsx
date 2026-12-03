import { useI18n, LANGUAGES } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher({ onDark = false, className = "" }) {
  const { lang, setLang } = useI18n();

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {LANGUAGES.map((l, i) => (
        <div key={l.code} className="flex items-center">
          {i > 0 && (
            <span
              aria-hidden="true"
              className={cn(
                "mx-1 text-[9px]",
                onDark ? "text-white/50" : "text-ink/50"
              )}
            >
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(l.code)}
            aria-label={l.name}
            aria-current={lang === l.code ? "true" : undefined}
            className={cn(
              "px-1 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors",
              lang === l.code
                ? onDark
                  ? "text-white"
                  : "text-ink"
                : onDark
                  ? "text-white/70 hover:text-white"
                  : "text-taupe hover:text-ink"
            )}
          >
            {l.label}
          </button>
        </div>
      ))}
    </div>
  );
}