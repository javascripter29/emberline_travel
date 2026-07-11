export type Theme = "night" | "day";

/** HSL channel triplets (no hsl() wrapper) consumed as CSS variables. */
export const PALETTES: Record<Theme, Record<string, string>> = {
  night: {
    "--background": "204 67% 8%",
    "--foreground": "0 0% 100%",
    "--muted-foreground": "206 18% 72%",
    "--border": "204 24% 20%",
  },
  day: {
    "--background": "42 36% 95%",
    "--foreground": "198 34% 12%",
    "--muted-foreground": "198 10% 38%",
    "--border": "38 18% 80%",
  },
};
