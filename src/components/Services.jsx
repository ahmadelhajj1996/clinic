import { Activity, Baby, ShieldPlus, Smile, Sparkles, Stethoscope } from "lucide-react";
import { useTranslation } from "react-i18next";
import useInView from "../hooks/useInView";
import AnimatedBackground from "./AnimatedBackground";
import Section from "./Section";

// Add or remove entries to match the treatments the clinic actually offers.
const SERVICES = [
  { key: "checkup", Icon: Stethoscope },
  { key: "fillings", Icon: ShieldPlus },
  { key: "rootCanal", Icon: Activity },
  { key: "whitening", Icon: Sparkles },
  { key: "cosmetic", Icon: Smile },
  { key: "children", Icon: Baby },
];

const STAGGER_MS = 100;

const CARD_CLASS =
  "h-full rounded-3xl border border-rose-200 bg-gradient-to-br from-white via-white to-rose-50 p-7 text-start shadow-lg shadow-rose-200/50 transition duration-300 hover:border-rose-300 hover:shadow-2xl motion-safe:hover:-translate-y-1";

function ServiceCard({ serviceKey, Icon, delay }) {
  const { t } = useTranslation();
  const [cardRef, isVisible] = useInView();

  return (
    // The list item animates and the card handles hover, so their transforms don't clash.
    <li
      ref={cardRef}
      className={isVisible ? "anim-fade-up" : "motion-safe:opacity-0"}
      // "backwards" keeps the card in its starting state during the delay.
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      <div className={CARD_CLASS}>
        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mb-2 text-xl font-bold text-slate-900">
          {t(`services.items.${serviceKey}.title`)}
        </h3>
        <p className="leading-7 text-slate-600">
          {t(`services.items.${serviceKey}.description`)}
        </p>
      </div>
    </li>
  );
}

function Services() {
  const { t } = useTranslation();

  return (
    // The background color sits on the wrapper so it doesn't cover the animation.
    <div className="relative isolate overflow-hidden bg-slate-50">
      <AnimatedBackground />

      <Section id="services" title={t("services.title")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ key, Icon }, index) => (
            <ServiceCard
              key={key}
              serviceKey={key}
              Icon={Icon}
              delay={(index % 3) * STAGGER_MS}
            />
          ))}
        </ul>
      </Section>
    </div>
  );
}

export default Services;