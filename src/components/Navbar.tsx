const LINKS = [
  { label: "Home", id: "home", active: true },
  { label: "Destinations", id: "destinations", active: false },
  { label: "Journeys", id: "journeys", active: false },
  { label: "Concierge", id: "concierge", active: false },
  { label: "Contact", id: "contact", active: false },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar({ onPlan }: { onPlan: () => void }) {
  return (
    <nav className="relative z-10 flex w-full items-center justify-between px-10 py-6 lg:px-14">
      <button
        type="button"
        onClick={() => scrollTo("home")}
        className="text-3xl tracking-tight text-foreground"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Emberline<sup className="text-xs"> Travel</sup>
      </button>

      <div className="hidden items-center gap-8 md:flex">
        {LINKS.map((l) => (
          <button
            key={l.label}
            type="button"
            onClick={() => scrollTo(l.id)}
            className={
              "text-sm transition-colors hover:text-foreground " +
              (l.active ? "text-foreground" : "text-muted-foreground")
            }
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03]"
          onClick={onPlan}
        >
          Plan a Trip
        </button>
      </div>
    </nav>
  );
}
