const COLS = [
  {
    title: "Travel",
    links: [
      { label: "Destinations", id: "destinations" },
      { label: "Journeys", id: "journeys" },
      { label: "Families", id: "contact" },
      { label: "Honeymoons", id: "contact" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Concierge", id: "concierge" },
      { label: "Hotels", id: "destinations" },
      { label: "Guides", id: "journeys" },
      { label: "Support", id: "contact" },
    ],
  },
  {
    title: "Reach",
    links: [
      { label: "Contact", id: "contact" },
      { label: "Instagram", id: "contact" },
      { label: "Trip Brief", id: "contact" },
      { label: "Reservations", id: "contact" },
    ],
  },
];

const BG_CARD = "color-mix(in srgb, hsl(var(--background)) 92%, hsl(var(--foreground)))";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Footer({ onPlan }: { onPlan: () => void }) {
  return (
    <footer className="relative z-10 px-6 pb-12 pt-24" style={{ backgroundColor: BG_CARD }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-border pb-16 md:grid-cols-2">
          <div>
            <p
              className="max-w-md text-3xl leading-[1.1] text-foreground sm:text-4xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Your next trip should feel considered before you pack.{" "}
              <em className="not-italic text-muted-foreground">We handle the moving parts.</em>
            </p>
            <button
              type="button"
              className="liquid-glass mt-8 inline-flex rounded-full px-7 py-3 text-sm text-foreground transition-transform hover:scale-[1.03]"
              style={{ border: "1px solid hsl(var(--foreground) / 0.18)" }}
              onClick={onPlan}
            >
              Plan a Trip
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {c.title}
                </h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <button
                        type="button"
                        onClick={() => scrollTo(l.id)}
                        className="text-left text-sm text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="select-none border-b border-border py-12 text-center">
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="text-[18vw] leading-[0.8] tracking-tight text-foreground"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Emberline<sup className="text-[0.25em] align-super"> Travel</sup>
          </button>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>(c) 2026 Emberline Travel</span>
          <span className="tabular-nums">48.8566 N · 2.3522 E</span>
          <span>Tailored outdoor journeys, booked end to end.</span>
        </div>
      </div>
    </footer>
  );
}
