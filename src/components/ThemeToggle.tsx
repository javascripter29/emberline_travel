import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/theme/ThemeContext";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  size?: "sm" | "lg";
  className?: string;
}

// track inner travel = trackWidth - 2*pad - knob
const DIMS = {
  sm: { track: "h-9 w-[72px]", pad: 4, knob: 28, icon: 15, travel: 72 - 8 - 28 },
  lg: { track: "h-[68px] w-[148px]", pad: 6, knob: 56, icon: 26, travel: 148 - 12 - 56 },
} as const;

/**
 * Liquid-glass day/night switch. Sun on the day side, moon + tiny stars on the
 * night side, knob slides with a soft spring. Triggers the global spring-zoom
 * theme transition. Day sits on the left, night on the right.
 */
export default function ThemeToggle({ size = "sm", className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isNight = theme === "night";
  const d = DIMS[size];

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isNight}
      aria-label={isNight ? "Switch to day theme" : "Switch to night theme"}
      onClick={toggleTheme}
      className={cn(
        "liquid-glass group relative flex items-center rounded-full",
        "cursor-pointer outline-none transition-transform hover:scale-[1.03]",
        "focus-visible:ring-2 focus-visible:ring-foreground/40",
        d.track,
        className
      )}
      style={{
        padding: d.pad,
        // foreground-based tint + ring → readable on BOTH palettes
        // (dark on cream in day, light on navy at night)
        backgroundColor: "hsl(var(--foreground) / 0.07)",
        border: "1px solid hsl(var(--foreground) / 0.22)",
      }}
    >
      {/* Inner glow tinted to the active side */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-70 transition-opacity duration-500"
        style={{
          background: isNight
            ? "radial-gradient(120% 80% at 78% 50%, rgba(120,160,255,0.18), transparent 60%)"
            : "radial-gradient(120% 80% at 22% 50%, rgba(255,210,120,0.28), transparent 60%)",
        }}
      />

      {/* Faint inactive-side icons behind the knob */}
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-between"
        style={{ paddingLeft: d.pad + 6, paddingRight: d.pad + 6 }}
      >
        <Sun
          size={d.icon}
          className={cn("transition-opacity duration-500", isNight ? "opacity-30" : "opacity-0")}
        />
        <Moon
          size={d.icon}
          className={cn("transition-opacity duration-500", isNight ? "opacity-0" : "opacity-30")}
        />
      </span>

      {/* Sliding knob */}
      <motion.span
        className="liquid-glass relative z-10 flex items-center justify-center rounded-full"
        style={{
          height: d.knob,
          width: d.knob,
          // raised knob: visible fill + ring + soft shadow on either palette
          backgroundColor: "hsl(var(--foreground) / 0.14)",
          border: "1px solid hsl(var(--foreground) / 0.28)",
          boxShadow: "0 2px 10px hsl(var(--foreground) / 0.20)",
        }}
        animate={{ x: isNight ? d.travel : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      >
        {isNight ? (
          <span className="relative flex items-center justify-center text-foreground">
            <Moon size={d.icon} />
            {/* tiny stars */}
            <span aria-hidden className="absolute rounded-full bg-foreground" style={{ width: 2, height: 2, top: 3, right: 3 }} />
            <span aria-hidden className="absolute rounded-full bg-foreground/80" style={{ width: 1.5, height: 1.5, bottom: 5, left: 4 }} />
            <span aria-hidden className="absolute rounded-full bg-foreground/60" style={{ width: 1.5, height: 1.5, top: 7, left: 6 }} />
          </span>
        ) : (
          <Sun size={d.icon} className="text-foreground" />
        )}
      </motion.span>
    </button>
  );
}
