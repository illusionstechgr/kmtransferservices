export const PHONE_E164 = "306932287078";
export const PHONE_DISPLAY = "+30 693 228 7078";
export const PHONE_TEL = "+306932287078";

const DEFAULT_TEXTS = {
  intro: "Hello KM Transfer Services, I would like to book a luxury transfer.",
  pickup: "Pickup",
  dropoff: "Destination",
  date: "Date",
  time: "Time",
  pax: "Pax",
  luggage: "Luggage",
  service: "Service",
  notes: "Notes",
  closing: "Please confirm availability. Thank you!",
};

export function whatsappLink(message) {
  const base = `https://wa.me/${PHONE_E164}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildTransferMessage(form, texts = DEFAULT_TEXTS) {
  const m = { ...DEFAULT_TEXTS, ...texts };

  const details = [
    form.pickup && `${m.pickup}: ${form.pickup}`,
    form.dropoff && `${m.dropoff}: ${form.dropoff}`,
    form.date && `${m.date}: ${form.date}`,
    form.time && `${m.time}: ${form.time}`,
    form.passengers && `${m.pax}: ${form.passengers}`,
    form.luggage && `${m.luggage}: ${form.luggage}`,
    form.serviceLabel && `${m.service}: ${form.serviceLabel}`,
    form.notes && `${m.notes}: ${form.notes}`,
  ].filter(Boolean);

  return [m.intro, "", ...details.map((line) => `• ${line}`), "", m.closing].join("\n");
}