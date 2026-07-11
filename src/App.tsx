import { FormEvent, useState } from "react";
import { Check, X } from "lucide-react";
import { ThemeProvider } from "@/theme/ThemeContext";
import VideoBackground from "@/components/VideoBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statement from "@/components/sections/Statement";
import Marquee from "@/components/sections/Marquee";
import Cards from "@/components/sections/Cards";
import Trips from "@/components/sections/Trips";
import Stats from "@/components/sections/Stats";
import Quote from "@/components/sections/Quote";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/Footer";

export interface TripChoice {
  name: string;
  place: string;
  season: string;
}

function GradientStrip({
  from,
  to,
  className = "h-28",
}: {
  from: string;
  to: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`relative z-10 w-full ${className}`}
      style={{ backgroundImage: `linear-gradient(180deg, ${from}, ${to})` }}
    />
  );
}

const BG = "hsl(var(--background))";
const DEFAULT_TRIP = { name: "Custom journey", place: "Flexible", season: "Any season" };

function BookingDialog({
  trip,
  onClose,
  onSubmit,
}: {
  trip: TripChoice;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <div className="fixed inset-0 z-[90] bg-black/45 p-4 backdrop-blur-sm">
      <div className="ml-auto flex h-full max-w-lg flex-col overflow-auto rounded-[2rem] border border-border bg-background p-5 text-foreground shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Trip request</p>
            <h2
              className="mt-2 text-5xl font-normal leading-none"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {trip.name}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {trip.place} / {trip.season}
            </p>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border"
            aria-label="Close booking form"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <form className="mt-8 flex flex-col gap-4" onSubmit={onSubmit}>
          <label className="flex flex-col gap-2 text-sm">
            Name
            <input
              required
              className="rounded-2xl border border-border bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="Your name"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Email
            <input
              required
              type="email"
              className="rounded-2xl border border-border bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="you@example.com"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Travelers
            <select className="rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-foreground">
              <option>2 travelers</option>
              <option>Family trip</option>
              <option>Solo trip</option>
              <option>Small group</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Notes
            <textarea
              className="min-h-28 rounded-2xl border border-border bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="Dates, budget, pace, hotel style..."
            />
          </label>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
          >
            Send request
            <Check size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [bookingTrip, setBookingTrip] = useState<TripChoice | null>(null);
  const [notice, setNotice] = useState("");

  const openBooking = (trip: TripChoice = DEFAULT_TRIP) => setBookingTrip(trip);

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBookingTrip(null);
    setNotice("Request sent. We will reply with route ideas shortly.");
    window.setTimeout(() => setNotice(""), 3600);
  };

  return (
    <ThemeProvider>
      <VideoBackground />

      <div className="relative z-10">
        <header id="home" className="flex min-h-[100dvh] flex-col">
          <Navbar onPlan={() => openBooking()} />
          <div className="flex flex-1 items-center justify-center">
            <Hero onPlan={() => openBooking()} />
          </div>
        </header>

        <GradientStrip from="transparent" to={BG} />

        <Statement />
        <Marquee />
        <Cards onPlan={openBooking} />
        <Trips onPlan={openBooking} />
        <Stats />
        <Quote />
        <Newsletter />
        <Footer onPlan={() => openBooking()} />
      </div>

      {bookingTrip && (
        <BookingDialog
          trip={bookingTrip}
          onClose={() => setBookingTrip(null)}
          onSubmit={submitBooking}
        />
      )}

      {notice && (
        <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background shadow-2xl">
          <Check size={16} />
          {notice}
        </div>
      )}
    </ThemeProvider>
  );
}
