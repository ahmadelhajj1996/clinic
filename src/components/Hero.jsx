  import { useEffect, useState } from "react";
  import { Phone } from "lucide-react";
  import { useTranslation } from "react-i18next";
  import { CLINIC, scrollToSection, telUrl, whatsappUrl } from "../config/clinic";
  import { HERO_SLIDES } from "../config/heroImages";
  import AnimatedBackground from "./AnimatedBackground";
  import WhatsAppIcon from "./WhatsAppIcon";

  const SLIDE_DURATION = 6000;

  const BUTTON_CLASS =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";
  // Solid rose gradient for the main action.
  const PRIMARY_CLASS = `${BUTTON_CLASS} bg-gradient-to-r from-rose-700 via-rose-600 to-rose-500 text-white shadow-lg shadow-rose-500/30 hover:brightness-110`;
  // White blending into rose for the second action.
  const SECONDARY_CLASS = `${BUTTON_CLASS} border border-rose-200 bg-gradient-to-r from-white via-rose-50 to-rose-200 text-rose-800 shadow-md shadow-rose-200/50 hover:border-rose-300`;

  function Hero() {
    const { t } = useTranslation();
    const [current, setCurrent] = useState(0);
    const bookingUrl = whatsappUrl(t("booking.message"));
    const [phone] = CLINIC.phones;

    // Restarts after every change, so a manual click gets the full duration.
    useEffect(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

      const timer = setTimeout(
        () => setCurrent((index) => (index + 1) % HERO_SLIDES.length),
        SLIDE_DURATION,
      );
      return () => clearTimeout(timer);
    }, [current]);

    return (
      <section
        aria-label={t("hero.ariaLabel")}
        className="relative isolate overflow-hidden bg-gradient-to-br from-teal-50 via-white to-slate-50 px-6 pb-16 pt-20 sm:px-8 lg:px-12"
      >
        <AnimatedBackground />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="text-center lg:text-start">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-rose-500 sm:text-base rtl:text-lg rtl:tracking-normal">
              {t("brand.name")}
            </p>

            <h1
              key={current}
              className="anim-fade-up min-h-[2.5em] text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl rtl:leading-normal"
            >
              {t(`hero.slides.${HERO_SLIDES[current].id}`)}
            </h1>

            <p className="mx-auto mt-4 max-w-xl leading-8 text-slate-600 sm:text-lg lg:mx-0">
              {t("hero.description")}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {bookingUrl ? (
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={PRIMARY_CLASS}>
                  <WhatsAppIcon className="h-5 w-5" />
                  {t("hero.primaryButton")}
                </a>
              ) : (
                <button type="button" onClick={() => scrollToSection("contact")} className={PRIMARY_CLASS}>
                  {t("hero.primaryButton")}
                </button>
              )}

              <button type="button" onClick={() => scrollToSection("services")} className={SECONDARY_CLASS}>
                {t("hero.secondaryButton")}
              </button>

              {phone && (
                <a
                  href={telUrl(phone)}
                  aria-label={t("hero.phone")}
                  className={`${SECONDARY_CLASS} !px-3`}
                >
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl">
            {/* All photos stay mounted so they can cross-fade without flicker. */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-teal-100 shadow-2xl shadow-teal-900/20 ">
              {HERO_SLIDES.map(({ id, src }, index) => (
                <img
                  key={id}
                  src={src}
                  alt=""
                  loading={index === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ${
                    index === current ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  export default Hero;