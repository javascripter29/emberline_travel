import Reveal from "../Reveal";

const STATS = [
  { value: "34", label: "Curated regions" },
  { value: "96h", label: "Proposal turnaround" },
  { value: "18", label: "Local guide partners" },
  { value: "24/7", label: "Travel support" },
];

const BG_CARD = "color-mix(in srgb, hsl(var(--background)) 95%, hsl(var(--foreground)))";

export default function Stats() {
  return (
    <section className="relative z-10 px-6 py-28" style={{ backgroundColor: BG_CARD }}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} style={{ animationDelay: `${i * 0.1}s` }} className="text-center">
            <div
              className="text-6xl leading-none text-foreground sm:text-7xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {s.value}
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
