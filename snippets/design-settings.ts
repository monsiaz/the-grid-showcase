// Excerpt from the-grid — CMS-driven design tokens.
// A single Payload global ("Design Settings") exposes typed visual knobs to
// non-technical editors (accent color, radius, spacing, hero scale, font).
// getDesignSettings() reads the global server-side; a <DesignVars> component
// then injects the resolved values as CSS custom properties in <head>, so the
// whole site re-themes from the admin with no code change. Fails safe to
// DEFAULTS if the DB is cold/unavailable.

export type DesignSettings = {
  accentColor: "red" | "white" | "gold" | "navy";
  parallaxIntensity: number;
  cardHoverStyle: "zoom" | "lift" | "flat";
  cardBorderRadius: "default" | "sharp" | "round";
  sectionSpacing: "compact" | "normal" | "spacious";
  heroTitleSize: "normal" | "large" | "xl";
  globalFont: "spartan" | "inter" | "syne";
  stickyHeader: boolean;
  headerMenuStyle: "default" | "liquid";
};

const DEFAULTS: DesignSettings = {
  accentColor: "red",
  parallaxIntensity: 15,
  cardHoverStyle: "zoom",
  cardBorderRadius: "default",
  sectionSpacing: "normal",
  heroTitleSize: "normal",
  globalFont: "spartan",
  stickyHeader: false,
  headerMenuStyle: "default",
};

/** Accent option → hex value injected as the CSS `--accent` variable. */
export const ACCENT_HEX: Record<DesignSettings["accentColor"], string> = {
  red: "#b6483f",
  white: "#f0f0f0",
  gold: "#c9a84c",
  navy: "#2b4a8a",
};

export async function getDesignSettings(
  load: () => Promise<Partial<DesignSettings>>,
): Promise<DesignSettings> {
  try {
    const doc = await load();
    return { ...DEFAULTS, ...doc };
  } catch {
    // Never break a render because design config is unreachable.
    return DEFAULTS;
  }
}
