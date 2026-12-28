export default function Outro() {
  return (
    <section className="flex min-h-svh flex-col items-start justify-center gap-10 bg-ink px-6 py-20 text-paper md:px-18">
      <h2 className="outro-item max-w-5xl text-5xl font-semibold tracking-tighter md:text-8xl">
        Drag it, scroll it, read the code.
      </h2>
      <a
        href="https://github.com/oleksandr-vyshnevskyi/gsap-r3f-lab"
        target="_blank"
        rel="noopener noreferrer"
        className="outro-item border-b-2 border-current pb-1 text-xl text-signal transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-signal md:text-2xl"
      >
        View on GitHub
      </a>
    </section>
  );
}
