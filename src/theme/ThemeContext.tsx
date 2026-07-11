import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  useAnimationControls,
  useReducedMotion,
  type AnimationControls,
} from "framer-motion";
import { PALETTES, type Theme } from "./palettes";

interface ThemeContextValue {
  /** The currently *applied* theme — drives CSS vars + visible video. */
  theme: Theme;
  /** Trigger the spring-zoom transition to the other theme. */
  toggleTheme: () => void;
  /** True while a transition animation is mid-flight. */
  isTransitioning: boolean;
  /** Imperative scale controls the VideoBackground binds to. */
  videoControls: AnimationControls;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Day is the default on load; user toggles into night.
  const [theme, setTheme] = useState<Theme>("day");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const videoControls = useAnimationControls();
  const busy = useRef(false);

  const toggleTheme = useCallback(() => {
    if (busy.current) return;
    const next: Theme = theme === "night" ? "day" : "night";

    // Reduced motion: skip the zoom, just crossfade + recolor.
    if (prefersReducedMotion) {
      setTheme(next);
      return;
    }

    busy.current = true;
    setIsTransitioning(true);

    // 1) Gentle zoom OUT (ease-in, ~0.25s).
    videoControls
      .start({ scale: 0.92, transition: { duration: 0.25, ease: "easeIn" } })
      .then(() => {
        // 2) At the punch: swap visible video + recolor UI together.
        setTheme(next);
        // 3) Spring back IN with overshoot (~1.06) then settle to 1.
        return videoControls.start({
          scale: 1,
          transition: { type: "spring", stiffness: 300, damping: 18 },
        });
      })
      .then(() => {
        busy.current = false;
        setIsTransitioning(false);
      });
  }, [theme, prefersReducedMotion, videoControls]);

  const value = useMemo(
    () => ({ theme, toggleTheme, isTransitioning, videoControls }),
    [theme, toggleTheme, isTransitioning, videoControls]
  );

  // Apply the palette as inline CSS variables on the theme root.
  const cssVars = PALETTES[theme] as React.CSSProperties;

  return (
    <ThemeContext.Provider value={value}>
      <div
        className="theme-root relative min-h-[100dvh] w-full overflow-x-hidden"
        style={cssVars}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
