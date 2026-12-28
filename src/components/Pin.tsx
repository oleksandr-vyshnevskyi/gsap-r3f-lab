import { CURVE_END, CURVE_PATH } from "@/lib/curve";

export default function Pin() {
  return (
    <section className="grid h-svh content-center items-center gap-8 overflow-hidden bg-signal px-6 py-12 md:grid-cols-[24rem_1fr] md:px-18">
      <div className="md:self-start">
        <h2 className="text-5xl font-semibold tracking-tighter md:text-7xl">
          Scroll is time
        </h2>
        <p className="mt-6 max-w-xs text-lg md:text-xl">
          The page stands still while your scroll draws the easing curve.
        </p>
      </div>
      <svg
        viewBox="0 0 640 540"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        className="max-h-[55svh] w-full md:max-h-[80svh]"
      >
        <path d="M30 505H610M30 505V35" strokeWidth={2} opacity={0.35} />
        <path
          className="pin-curve"
          d={CURVE_PATH}
          pathLength={1}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <circle
          className="pin-ball"
          cx={CURVE_END.x}
          cy={CURVE_END.y}
          r={26}
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </section>
  );
}
