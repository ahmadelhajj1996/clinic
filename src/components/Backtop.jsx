import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { whatsappUrl } from "../config/clinic";
import WhatsAppIcon from "./WhatsAppIcon";

const SCROLL_THRESHOLD = 500;
const PULSE_COUNT = 3;

// The wrapper is positioned and animated, so it doesn't clash with the button's hover lift.
const FAB_WRAPPER_CLASS = "anim-fade-up fixed z-40";

const FAB_CLASS =
  "group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-700 via-rose-600 to-rose-500 text-white shadow-lg shadow-rose-500/30 transition duration-300 hover:shadow-xl hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-110";

const ICON_CLASS = "h-5 w-5 transition-transform duration-300";

/** Floating actions: language switcher, WhatsApp and back to top. */
function Backtop() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const nextLanguage = i18n.dir() === "rtl" ? "en" : "ar";
  const bookingUrl = whatsappUrl(t("booking.message"));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`${FAB_WRAPPER_CLASS} end-4 top-4`}>
        <button
          type="button"
          onClick={() => i18n.changeLanguage(nextLanguage)}
          aria-label={t("actions.switchLanguage")}
          lang={nextLanguage}
          className={`${FAB_CLASS} text-sm font-semibold`}
        >
          <span className="!text-white transition-transform duration-300 motion-safe:group-hover:scale-110">
            {nextLanguage.toUpperCase()}
          </span>
        </button>
      </div>

      {bookingUrl && (
        <div className={`${FAB_WRAPPER_CLASS} bottom-4 start-4 md:bottom-8`}>
          {/* Decorative ring behind the button. It stops after a few pulses to avoid distraction. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-green-500 motion-safe:animate-ping"
            style={{ animationIterationCount: PULSE_COUNT }}
          />
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("actions.whatsapp")}
            className={FAB_CLASS}
          >
            <WhatsAppIcon className={`${ICON_CLASS}  !text-white motion-safe:group-hover:rotate-12`} />
          </a>
        </div>
      )}

      {isScrolled && (
        <div className={`${FAB_WRAPPER_CLASS} bottom-4 end-4 md:bottom-8`}>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("actions.backToTop")}
            className={FAB_CLASS}
          >
            <ArrowUp
              className={`${ICON_CLASS} !stroke-white !text-white motion-safe:group-hover:animate-bounce`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </>
  );
}

export default Backtop;