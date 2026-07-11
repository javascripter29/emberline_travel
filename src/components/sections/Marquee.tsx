const WORDS = [
  "Alpine lodges",
  "Lake camps",
  "Private guides",
  "Firelit dinners",
  "Night skies",
  "Scenic transfers",
  "Tailored routes",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w, i) => (
        <span key={i} className="flex items-center">
          <span
            className="px-8 text-4xl text-foreground sm:text-6xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {w}
          </span>
          <span className="text-2xl text-muted-foreground sm:text-3xl">*</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="marquee-pause relative z-10 overflow-hidden border-y border-border py-10"
      style={{ backgroundColor: "hsl(var(--background))" }}
      aria-hidden
    >
      <div className="flex w-max animate-marquee">
        <Row />
        <Row />
      </div>
    </section>
  );
}
