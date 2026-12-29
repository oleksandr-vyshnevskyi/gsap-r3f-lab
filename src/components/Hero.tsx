"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

import HeroScene from "@/components/HeroScene";

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { duration: 1, ease: "power3.out" },
        });

        tl.from(".hero-line", { yPercent: 110, stagger: 0.14 });
        tl.from(".hero-text", { y: 30, autoAlpha: 0 }, "-=0.6");
      });
    },
    { scope: container },
  );
  return (
    <section
      ref={container}
      className="grid min-h-svh items-center gap-10 bg-mist px-6 py-12 md:grid-cols-2 md:px-18"
    >
      <div>
        <h1 className="text-[clamp(4.5rem,13vw,11rem)] leading-[0.9] font-semibold tracking-[-0.06em]">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span className="hero-line block">Motion</span>
          </span>{" "}
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span className="hero-line block">Lab</span>
          </span>
        </h1>
        <p className="hero-text mt-8 max-w-md text-lg leading-normal text-muted md:text-2xl">
          GSAP timelines and a React Three Fiber scene, built in Next.js.
        </p>
      </div>
      <HeroScene />
    </section>
  );
}
