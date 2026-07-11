import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";

const BG_CARD = "color-mix(in srgb, hsl(var(--background)) 95%, hsl(var(--foreground)))";

export default function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative z-10 px-6 py-32" style={{ backgroundColor: BG_CARD }}>
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Trip brief</p>
        <h2
          className="mt-5 text-4xl font-normal leading-[1.05] text-foreground sm:text-6xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Tell us where <em className="not-italic text-muted-foreground">you want to wake up.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Send your email and our travel designer will reply with three route ideas, suggested
          dates, and an honest first budget.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mx-auto mt-10 flex max-w-md items-center gap-2"
        >
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="liquid-glass h-14 flex-1 rounded-full bg-transparent px-6 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
            style={{ border: "1px solid hsl(var(--foreground) / 0.18)" }}
          />
          <button
            type="submit"
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-background transition-transform hover:scale-[1.05]"
            style={{ backgroundColor: "hsl(var(--foreground))" }}
            aria-label="Send trip brief"
          >
            <ArrowRight size={20} />
          </button>
        </form>

        <p className="mt-4 h-5 text-sm text-muted-foreground">
          {sent ? "Trip brief received. We will send route ideas shortly." : ""}
        </p>
      </Reveal>
    </section>
  );
}
