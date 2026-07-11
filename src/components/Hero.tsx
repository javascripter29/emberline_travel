import { ArrowRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Hero({ onPlan }: { onPlan: () => void }) {
  return (
    <section
      className="relative z-10 flex flex-col items-center px-6 py-[90px] pb-40 pt-32 text-center"
      style={{ transform: "translateY(-170px)" }}
    >
      <h1
        className="animate-fade-rise max-w-7xl text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Journeys tuned to <em className="not-italic text-muted-foreground">your hour</em>{" "}
        <em className="not-italic text-muted-foreground">of wonder.</em>
      </h1>

      <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Boutique escapes across ridgelines, lakes, and firelit camps. Switch day to night and
        preview the pace before your advisor shapes the route.
      </p>

      <div className="animate-fade-rise-delay-2 mt-10 flex flex-col items-center gap-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            onClick={onPlan}
          >
            Build my route
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="liquid-glass rounded-full px-6 py-3 text-sm text-foreground transition-transform hover:scale-[1.03]"
            onClick={() => document.getElementById("journeys")?.scrollIntoView({ behavior: "smooth" })}
          >
            See journeys
          </button>
        </div>
        <ThemeToggle size="lg" />
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Day plan / Night plan
        </span>
      </div>
    </section>
  );
}
