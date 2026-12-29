"use client";

import { useRef } from "react";
import { CURVE_END, CURVE_PATH, CURVE_START } from "@/lib/curve";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function Pin() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "+=1100",
            pin: true,
            scrub: 1,
          },
        });

        tl.from(".pin-clip", { attr: { width: CURVE_START.x } }, 0);
        tl.from(".pin-ball", { attr: { cx: CURVE_START.x } }, 0);
        tl.from(
          ".pin-ball",
          { attr: { cy: CURVE_START.y }, ease: "power3.inOut" },
          0,
        );
      });
    },
    { scope: container },
  );
  return (
    <section
      ref={container}
      className="grid h-svh content-center items-center gap-8 overflow-hidden bg-signal px-6 py-12 md:grid-cols-[24rem_1fr] md:px-18"
    >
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
        <clipPath id="curve-clip">
          <rect className="pin-clip" width={CURVE_END.x} height={540} />
        </clipPath>
        <path d="M30 505H610M30 505V35" strokeWidth={2} opacity={0.35} />
        <path
          d={CURVE_PATH}
          clipPath="url(#curve-clip)"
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
