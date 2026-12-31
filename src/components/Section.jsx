import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { useReveal } from "../hooks/useReveal";

/** Shared section wrapper: heading, accent line and reveal animation. */
function Section({ id, title, className = "bg-white", children }) {
  const { t } = useTranslation();
  const [ref, isVisible] = useReveal();
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={titleId}
      className={`overflow-hidden px-6 py-20 sm:px-8 lg:px-12 lg:py-28 ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-6xl transition-all duration-700 ease-out ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose-600 rtl:tracking-normal">
            {t("brand.name")}
          </p>
          <h2
            id={titleId}
            className="text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl rtl:leading-normal"
          >
            {title}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-rose-600" />
        </header>
        {children}
      </div>
    </section>
  );
}

Section.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Section;