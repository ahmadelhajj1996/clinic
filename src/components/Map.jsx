import { MapPin, Phone } from "lucide-react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { CLINIC, telUrl } from "../config/clinic";
import useInView from "../hooks/useInView";
import AnimatedBackground from "./AnimatedBackground";
import Section from "./Section";

const PANEL_CLASS =
  "h-full rounded-3xl border border-rose-200 shadow-xl shadow-rose-200/50 transition duration-300 hover:border-rose-300 hover:shadow-2xl";
const MAP_CLASS = `${PANEL_CLASS} min-h-[380px] overflow-hidden bg-white`;
const DETAILS_CLASS = `${PANEL_CLASS} bg-gradient-to-br from-white via-white to-rose-50 p-7 text-start motion-safe:hover:-translate-y-0.5 sm:p-10`;
const LINK_CLASS =
  "underline underline-offset-4 transition hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";

function Reveal({ delay = 0, children }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={isVisible ? "anim-fade-up" : "motion-safe:opacity-0"}
      // "backwards" keeps the panel in its starting state during the delay.
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      {children}
    </div>
  );
}

Reveal.propTypes = {
  delay: PropTypes.number,
  children: PropTypes.node.isRequired,
};

function ContactRow({ Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-sm font-semibold text-slate-900">{label}</dt>
        <dd className="mt-1 break-words leading-7 text-slate-600">{children}</dd>
      </div>
    </div>
  );
}

ContactRow.propTypes = {
  Icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

// Named ContactSection so it does not shadow JavaScript's built-in Map.
function ContactSection() {
  const { t, i18n } = useTranslation();
  const language = i18n.dir() === "rtl" ? "ar" : "en";
  const address = CLINIC.address[language];
  const soon = t("map.comingSoon");

  return (
    // The background color sits on the wrapper so it doesn't cover the animation.
    <div className="relative isolate overflow-hidden bg-slate-50">
      <AnimatedBackground />

      <Section id="contact" title={t("map.title")}>
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className={MAP_CLASS}>
              {CLINIC.mapEmbedUrl ? (
                <iframe
                  // "hl" sets the map's language to match the site.
                  src={`${CLINIC.mapEmbedUrl}&hl=${language}`}
                  title={t("map.location")}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[380px] w-full border-0"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-3 text-slate-500">
                  <MapPin className="h-10 w-10 text-rose-500" aria-hidden="true" />
                  <p>{soon}</p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className={DETAILS_CLASS}>
              <h3 className="mb-8 text-xl font-bold text-slate-900">{t("map.contact")}</h3>
              <dl className="space-y-7">
                <ContactRow Icon={MapPin} label={t("map.address")}>
                  {address ? (
                    <a
                      href={CLINIC.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK_CLASS}
                    >
                      {address}
                    </a>
                  ) : (
                    soon
                  )}
                </ContactRow>

                <ContactRow Icon={Phone} label={t("map.phone")}>
                  {CLINIC.phones.length
                    ? CLINIC.phones.map((phone) => (
                        <div key={phone}>
                          <a href={telUrl(phone)} className={LINK_CLASS}>
                            {/* Keeps the number left-to-right on the Arabic page. */}
                            <bdi dir="ltr">{phone}</bdi>
                          </a>
                        </div>
                      ))
                    : soon}
                </ContactRow>
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

export default ContactSection;