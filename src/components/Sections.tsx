const sections = [
  {
    id: "reveal",
    title: "Reveal",
    text: "Content slides in as you scroll.",
    className: "bg-neutral-900 text-white",
  },
  {
    id: "pin",
    title: "Pin",
    text: "This section stays in place while the page scrolls.",
    className: "bg-indigo-600 text-white",
  },
  {
    id: "outro",
    title: "Outro",
    text: "The last section of the page.",
    className: "bg-neutral-100 text-neutral-950",
  },
];

export default function Sections() {
  return (
    <div className="overflow-x-clip">
      {sections.map(({ id, title, text, className }) => (
        <section
          key={id}
          id={id}
          className={`flex min-h-screen items-center px-6 md:px-16 ${className}`}
        >
          <div className="section-content flex flex-col gap-4">
            <h2 className="text-4xl font-bold md:text-6xl">{title}</h2>
            <p className="text-lg opacity-80">{text}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
