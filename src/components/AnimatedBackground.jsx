import PropTypes from "prop-types";

/**
 * Decorative rose-and-white animation, reusable in any section.
 * The parent needs: "relative isolate overflow-hidden".
 */
function AnimatedBackground({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <span className="anim-drift absolute -end-24 -top-24 h-80 w-80 rounded-full bg-rose-300/40 blur-3xl" />
      <span className="anim-drift anim-reverse absolute -bottom-32 -start-24 h-96 w-96 rounded-full bg-rose-200/60 blur-3xl" />
      <span className="anim-float absolute start-[6%] top-[14%] h-5 w-5 rounded-full border-4 border-rose-300/70" />
      <span className="anim-float anim-delay absolute end-[10%] top-[58%] h-8 w-8 rounded-full bg-white shadow-lg shadow-rose-300/50" />
      <span className="anim-float absolute bottom-[12%] start-[46%] h-3 w-3 rounded-full bg-rose-400/60" />
    </div>
  );
}

AnimatedBackground.propTypes = { className: PropTypes.string };

export default AnimatedBackground;