import Reveal from "../Reveal";

export default function Statement() {
  return (
    <section
      id="concierge"
      className="relative z-10 px-6 py-32"
      style={{ backgroundColor: "hsl(var(--background))" }}
    >
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Concierge travel</p>
        <h2
          className="mt-6 text-4xl font-normal leading-[1.05] text-foreground sm:text-6xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          We design the route, book the stays, and leave room for{" "}
          <em className="not-italic text-muted-foreground">the unscheduled magic.</em>
        </h2>
      </Reveal>
    </section>
  );
}
