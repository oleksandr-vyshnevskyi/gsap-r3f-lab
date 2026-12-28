"use client"
import HeroScene from "@/components/HeroScene";

export default function Hero() {
  return (
    <section className="grid min-h-screen items-center gap-10 bg-neutral-950 px-6 py-16 text-white md:grid-cols-2 md:px-16">
      <div className="flex flex-col gap-6">
        <h1 className="text-5xl font-bold md:text-7xl">GSAP + R3F Lab</h1>
        <p className="text-lg text-neutral-400">Motion and 3D in React</p>
      </div>
      <HeroScene />
    </section>
  );
}
