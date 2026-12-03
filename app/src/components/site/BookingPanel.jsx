import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildTransferMessage, whatsappLink } from "@/lib/whatsapp";
import { useI18n } from "@/lib/i18n";

const initial = {
  pickup: "",
  dropoff: "",
  date: "",
  time: "",
  passengers: "2",
  luggage: "2",
  service: "airport",
  notes: "",
};

const SERVICE_KEYS = ["airport", "port", "point", "hourly", "nightlife"];

const field =
  "w-full rounded-none border-0 border-b border-ink/15 bg-transparent px-0 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-taupe/60 focus:border-steel";
const label = "block text-[10px] uppercase tracking-[0.26em] text-taupe";

export default function BookingPanel() {
  const { t } = useI18n();
  const [form, setForm] = useState(initial);

  const update = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const message = buildTransferMessage(
      { ...form, serviceLabel: t.booking.services[form.service] },
      t.whatsappMessage
    );
    window.open(whatsappLink(message), "_blank", "noopener");
  };

  return (
    <section id="book" className="relative z-10 -mt-16 px-5 sm:-mt-24 sm:px-8">
      <form
        onSubmit={submit}
        className="mx-auto max-w-5xl border border-ink/10 bg-bone p-7 shadow-[0_30px_80px_-40px_rgba(20,27,36,0.35)] sm:p-10"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="kicker mb-2 text-taupe">{t.booking.kicker}</p>
            <h2 className="font-heading text-3xl text-ink sm:text-4xl">
              {t.booking.title}
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-taupe">
            {t.booking.intro}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={label} htmlFor="pickup">
              {t.booking.pickupLabel}
            </label>
            <input
              id="pickup"
              required
              value={form.pickup}
              onChange={update("pickup")}
              placeholder={t.booking.pickupPlaceholder}
              className={field}
            />
          </div>

          <div>
            <label className={label} htmlFor="dropoff">
              {t.booking.dropoffLabel}
            </label>
            <input
              id="dropoff"
              required
              value={form.dropoff}
              onChange={update("dropoff")}
              placeholder={t.booking.dropoffPlaceholder}
              className={field}
            />
          </div>

          <div>
            <label className={label} htmlFor="service">
              {t.booking.serviceLabel}
            </label>
            <select
              id="service"
              value={form.service}
              onChange={update("service")}
              className={field}
            >
              {SERVICE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.booking.services[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={label} htmlFor="date">
              {t.booking.date}
            </label>
            <input
              id="date"
              type="date"
              value={form.date}
              onChange={update("date")}
              className={field}
            />
          </div>

          <div>
            <label className={label} htmlFor="time">
              {t.booking.time}
            </label>
            <input
              id="time"
              type="time"
              value={form.time}
              onChange={update("time")}
              className={field}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className={label} htmlFor="passengers">
                {t.booking.pax}
              </label>
              <select
                id="passengers"
                value={form.passengers}
                onChange={update("passengers")}
                className={field}
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="luggage">
                {t.booking.luggage}
              </label>
              <select
                id="luggage"
                value={form.luggage}
                onChange={update("luggage")}
                className={field}
              >
                {["0", "1", "2", "3", "4", "5", "6+"].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className={label} htmlFor="notes">
              {t.booking.notesLabel}
            </label>
            <input
              id="notes"
              value={form.notes}
              onChange={update("notes")}
              placeholder={t.booking.notesPlaceholder}
              className={field}
            />
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
            {t.booking.hint}
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-steel px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-bone transition-all hover:-translate-y-0.5 hover:bg-steel/90"
          >
            <MessageCircle className="h-4 w-4" />
            {t.booking.submit}
          </button>
        </div>
      </form>
    </section>
  );
}