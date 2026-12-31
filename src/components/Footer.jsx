import { useTranslation } from "react-i18next";
import useInView from "../hooks/useInView";
import AnimatedBackground from "./AnimatedBackground";

function Footer() {
  const { t } = useTranslation();
  const [textRef, isVisible] = useInView();

  return (
    <footer className="relative isolate overflow-hidden border-t border-slate-200 bg-white px-6 pb-20 pt-8 text-center text-sm text-slate-500 md:pb-8">
      <AnimatedBackground />

      <p
        ref={textRef}
        className={`leading-7 ${isVisible ? "anim-fade-up" : "motion-safe:opacity-0"}`}
      >
        <bdi dir="ltr">© {new Date().getFullYear()}</bdi>{" "}
        <span className="font-semibold text-slate-900">{t("brand.name")}</span>.{" "}
        {t("footer.rights")}
      </p>
    </footer>
  );
}

export default Footer;