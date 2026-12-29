"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
const rows = [
  {
    title: "useGSAP",
    text: "Runs animations inside React and cleans up after them.",
  },
  {
    title: "ScrollTrigger",
    text: "Connects any animation to the scroll position.",
  },
  {
    title: "matchMedia",
    text: "Turns motion off for people who asked for less of it.",
  },
];

export default function Reveal() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray<HTMLElement>(".reveal-row");
      mm.add(MOTION_OK, () => {
        items.forEach((item, index) => {
          gsap.from(item, {
            x: index % 2 === 0 ? -260 : 260,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
            },
          });
        });
      });
    },
    { scope: container },
  );
  return (
    <section
      ref={container}
      className="flex min-h-svh flex-col justify-center overflow-hidden bg-paper px-6 py-20 md:px-18"
    >
      {rows.map(({ title, text }) => (
        <div
          key={title}
          className="reveal-row grid items-center gap-4 border-t-2 border-ink py-8 last:border-b-2 md:grid-cols-[1fr_27rem]"
        >
          <h2 className="text-5xl font-semibold tracking-tighter md:text-7xl">
            {title}
          </h2>
          <p className="text-lg text-muted md:text-xl">{text}</p>
        </div>
      ))}
    </section>
  );
}
