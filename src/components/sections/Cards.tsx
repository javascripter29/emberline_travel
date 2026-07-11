import { Compass, Footprints, Tent, type LucideIcon } from "lucide-react";
import Reveal from "../Reveal";
import { useTheme } from "@/theme/ThemeContext";
import type { TripChoice } from "@/App";

interface Card {
  key: string;
  label: string;
  name: string;
  desc: string;
  glyph: LucideIcon;
  place: string;
  season: string;
}

const CARDS: Card[] = [
  {
    key: "trek",
    label: "01 - Highlands",
    name: "Trek",
    desc: "Guided ridge routes with lodge-to-lodge comfort.",
    glyph: Footprints,
    place: "Dolomites",
    season: "Jan-Apr",
  },
  {
    key: "camp",
    label: "02 - Lakeside",
    name: "Camp",
    desc: "Canvas suites, chef fires, and clear night skies.",
    glyph: Tent,
    place: "Norway",
    season: "May-Sep",
  },
  {
    key: "roam",
    label: "03 - Open Road",
    name: "Roam",
    desc: "Private transfers through wild scenic corridors.",
    glyph: Compass,
    place: "Hokkaido",
    season: "Dec-Mar",
  },
];

const BG_CARD = "color-mix(in srgb, hsl(var(--background)) 96%, hsl(var(--foreground)))";

export default function Cards({ onPlan }: { onPlan: (trip: TripChoice) => void }) {
  const { theme } = useTheme();

  return (
    <section id="destinations" className="relative z-10 px-6 py-32" style={{ backgroundColor: BG_CARD }}>
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Destinations</p>
          <h2
            className="mt-4 text-3xl font-normal leading-tight text-foreground sm:text-5xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Three travel moods, one dedicated advisor.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((c, i) => {
            const Glyph = c.glyph;
            return (
              <Reveal key={c.key} style={{ animationDelay: `${i * 0.12}s` }}>
                <article className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl p-8 transition-transform duration-500 ease-out hover:scale-[1.02]">
                  <img
                    src={`/cards/${c.key}-day.jpg`}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.08]"
                    style={{
                      opacity: theme === "day" ? 1 : 0,
                      transition: "opacity 700ms ease, transform 1600ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                  <img
                    src={`/cards/${c.key}-night.jpg`}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.08]"
                    style={{
                      opacity: theme === "night" ? 1 : 0,
                      transition: "opacity 700ms ease, transform 1600ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />

                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.65) 100%)",
                    }}
                  />
                  <div className="liquid-glass pointer-events-none absolute inset-0 rounded-2xl" />

                  <div className="relative flex items-start justify-between">
                    <span className="text-xs uppercase tracking-[0.18em] text-white/80">
                      {c.label}
                    </span>
                    <Glyph size={40} strokeWidth={1} className="text-white/70" aria-hidden />
                  </div>

                  <div className="relative">
                    <h3 className="text-2xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>
                      {c.name}
                    </h3>
                    <p className="mt-1 text-white/75">{c.desc}</p>
                    <button
                      type="button"
                      className="mt-5 rounded-full bg-white px-4 py-2 text-sm text-black transition-transform hover:scale-[1.03]"
                      onClick={() => onPlan({ name: c.name, place: c.place, season: c.season })}
                    >
                      Request this mood
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
