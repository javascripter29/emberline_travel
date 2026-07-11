import Reveal from "../Reveal";

export default function Quote() {
  return (
    <section
      className="relative z-10 px-6 py-36"
      style={{ backgroundColor: "hsl(var(--background))" }}
    >
      <Reveal className="mx-auto max-w-5xl text-center">
        <span
          className="block text-6xl leading-none text-muted-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          "
        </span>
        <blockquote
          className="mt-2 text-3xl font-normal leading-[1.15] text-foreground sm:text-5xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Every transfer, guide, and dinner felt invisible in the best way.{" "}
          <em className="not-italic text-muted-foreground">We only had to arrive.</em>
        </blockquote>
        <figcaption className="mt-10 text-xs uppercase tracking-[0.22em] text-muted-foreground">
          Lina M. - private family journey
        </figcaption>
      </Reveal>
    </section>
  );
}
