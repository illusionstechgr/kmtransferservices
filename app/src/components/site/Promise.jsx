import { Clock, Plane, UserRound, ReceiptText } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const icons = [Clock, Plane, UserRound, ReceiptText];

export default function Promise() {
  const { t } = useI18n();

  return (
    <section className="px-5 pt-20 sm:px-8 sm:pt-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {t.promise.map((item, i) => {
          const Icon = icons[i];
          return (
            <div key={item.title} className="bg-bone px-7 py-9">
              <Icon className="h-5 w-5 text-steel" strokeWidth={1.4} />
              <h3 className="mt-5 font-heading text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-taupe">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}