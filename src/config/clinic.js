/**
 * Single source of truth for clinic details.
 * Fill in the empty values. Anything left empty is hidden or shown as "coming soon".
 */
export const CLINIC = {
  // International format, digits only, e.g. country code + number
  whatsapp: "963996992004",
  // As it should be displayed, e.g. "+<country code> <number>"
  phones: ["+963 996 992 004"],
  email: "",
  address: {
    en: "Daraa, Al-Harra, Al-Harra ,  Public Square Abu Rashed Medical Complex Above Al-Duraibi Goldsmiths",
    ar: " درعا - الحارة - الساحة العامة - مجمع أبو راشد الطبي - فوق صاغة الدريبي  ",
  }, // Opens the clinic's location in Google Maps.
  mapUrl: "https://goo.gl/maps/zTQvHtm7qL9UiS9s7?g_st=ac",
  // Shows the map inside the page, centered on the clinic's coordinates.
  mapEmbedUrl:
    "https://www.google.com/maps?q=33.063297,36.004254&z=16&output=embed",
};

export const whatsappUrl = (message) =>
  CLINIC.whatsapp
    ? `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`
    : "";

export const telUrl = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
