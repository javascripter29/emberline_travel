import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import type { TripChoice } from "@/App";

interface Trip {
  n: string;
  name: string;
  place: string;
  season: string;
}

const TRIPS: Trip[] = [
  { n: "01", name: "Northern Lights Circuit", place: "Yukon, CA", season: "Sep-Mar" },
  { n: "02", name: "Patagonia Slow Traverse", place: "Patagonia, AR", season: "Nov-Feb" },
  { n: "03", name: "Dolomite Design Week", place: "Dolomites, IT", season: "Jan-Apr" },
  { n: "04", name: "Hokkaido Soft Snow", place: "Hokkaido, JP", season: "Dec-Mar" },
];

export default function Trips({ onPlan }: { onPlan: (trip: TripChoice) => void }) {
  return (
    <section
      id="journeys"
      className="relative z-10 px-6 py-32"
      style={{ backgroundColor: "hsl(var(--background))" }}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Signature journeys
            </p>
            <h2
              className="mt-4 text-4xl font-normal leading-[1.02] text-foreground sm:text-6xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Ready-made trips, adjusted around you.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Choose a starting point. We tune dates, hotels, guides, pace, and private transfers.
          </p>
        </Reveal>

        <div className="mt-16 border-b border-border">
          {TRIPS.map((t, i) => (
            <Reveal key={t.n} style={{ animationDelay: `${i * 0.08}s` }}>
              <button
                type="button"
                className="group flex w-full items-center justify-between gap-6 border-t border-border py-8 text-left transition-all duration-300 hover:pl-4 sm:py-10"
                onClick={() => onPlan(t)}
              >
                <div className="flex items-baseline gap-5 sm:gap-10">
                  <span className="text-xs tabular-nums text-muted-foreground">{t.n}</span>
                  <span
                    className="text-3xl leading-none text-foreground transition-colors duration-300 group-hover:text-muted-foreground sm:text-6xl"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {t.name}
                  </span>
                </div>

                <div className="flex items-center gap-6 sm:gap-12">
                  <span className="hidden text-sm text-muted-foreground md:block">{t.place}</span>
                  <span className="hidden text-sm text-muted-foreground md:block">{t.season}</span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:rotate-45 group-hover:border-foreground">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
