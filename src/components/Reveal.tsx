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
  return (
    <section className="flex min-h-svh flex-col justify-center overflow-hidden bg-paper px-6 py-20 md:px-18">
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
