import { useTranslation } from "react-i18next";
import useInView from "../hooks/useInView";
import AnimatedBackground from "./AnimatedBackground";
import Section from "./Section";

const CARD_CLASS =
  "mx-auto max-w-4xl space-y-5 rounded-3xl border border-rose-200 border-s-4 border-s-rose-600 bg-gradient-to-br from-white via-white to-rose-50 p-6 text-start leading-8 text-slate-600 shadow-xl shadow-rose-200/50 transition duration-300 hover:border-rose-300 hover:shadow-2xl motion-safe:hover:-translate-y-0.5 sm:p-10";

function About() {
  const { t } = useTranslation();
  const [cardRef, isVisible] = useInView();

  return (
    <div className="relative isolate overflow-hidden">
      <AnimatedBackground />
      <Section id="about" title={t("about.title")}>
        {/* The wrapper animates and the card handles hover, so their transforms don't clash. */}
        <div ref={cardRef} className={isVisible ? "anim-fade-up" : "motion-safe:opacity-0"}>
          <div className={CARD_CLASS}>
            <p>{t("about.description1")}</p>
            <p>{t("about.description2")}</p>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default About;