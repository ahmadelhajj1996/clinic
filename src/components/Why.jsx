import { CalendarCheck, HeartHandshake, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import useInView from "../hooks/useInView";
import AnimatedBackground from "./AnimatedBackground";
import Section from "./Section";

const REASONS = [
  { key: "gentle", Icon: HeartHandshake },
  { key: "hygiene", Icon: ShieldCheck },
  { key: "clear", Icon: MessageCircle },
  { key: "booking", Icon: CalendarCheck },
  { key: "family", Icon: Users },
];

const STAGGER_MS = 100;

const ITEM_CLASS = "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]";

const CARD_CLASS =
  "h-full rounded-3xl border border-rose-200 bg-gradient-to-br from-white via-white to-rose-50 p-7 text-start shadow-lg shadow-rose-200/50 transition duration-300 hover:border-rose-300 hover:shadow-2xl motion-safe:hover:-translate-y-1";

function ReasonCard({ reasonKey, Icon, delay }) {
  const { t } = useTranslation();
  const [cardRef, isVisible] = useInView();

  return (
    // The list item animates and the card handles hover, so their transforms don't clash.
    <li
      ref={cardRef}
      className={`${ITEM_CLASS} ${isVisible ? "anim-fade-up" : "motion-safe:opacity-0"}`}
      // "backwards" keeps the card in its starting state during the delay.
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      <div className={CARD_CLASS}>
        <Icon className="mb-5 h-8 w-8 text-rose-600" strokeWidth={1.8} aria-hidden="true" />
        <h3 className="mb-2 text-xl font-bold text-slate-900">
          {t(`why.items.${reasonKey}.title`)}
        </h3>
        <p className="leading-7 text-slate-600">{t(`why.items.${reasonKey}.description`)}</p>
      </div>
    </li>
  );
}

function Why() {
  const { t } = useTranslation();

  return (
    <div className="relative isolate overflow-hidden">
      <AnimatedBackground />

      <Section id="why" title={t("why.title")}>
        <ul className="flex flex-wrap justify-center gap-5">
          {REASONS.map(({ key, Icon }, index) => (
            <ReasonCard
              key={key}
              reasonKey={key}
              Icon={Icon}
              delay={(index % 3) * STAGGER_MS}
            />
          ))}
        </ul>
      </Section>
    </div>
  );
}

export default Why;