"use client";

import HeroScene from "@/components/HeroScene";

export default function Hero() {
  return (
    <section className="grid min-h-svh items-center gap-10 bg-mist px-6 py-12 md:grid-cols-2 md:px-18">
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
