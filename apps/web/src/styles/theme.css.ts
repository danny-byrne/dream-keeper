import { createGlobalTheme, createThemeContract } from "@vanilla-extract/css";

export const vars = createThemeContract({
  color: {
    bg: null,
    surface: null,
    surface2: null,
    border: null,
    text: null,
    textMuted: null,
    accent: null,
  },
  radius: {
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },
  space: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },
  shadow: {
    sm: null,
    md: null,
  },
  font: {
    sans: null,
    serif: null,
  },
  size: {
    maxMobile: null,
  },
});

createGlobalTheme(":root", vars, {
  color: {
    bg: "#0a0a0d",
    surface: "rgba(255,255,255,0.04)",
    surface2: "rgba(255,255,255,0.06)",
    border: "rgba(255,255,255,0.10)",
    text: "rgba(255,255,255,0.92)",
    textMuted: "rgba(255,255,255,0.62)",
    accent: "rgba(180,160,255,0.85)",
  },
  radius: {
    sm: "10px",
    md: "14px",
    lg: "18px",
    xl: "22px",
  },
  space: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "20px",
    xl: "28px",
  },
  shadow: {
    sm: "0 8px 30px rgba(0,0,0,0.25)",
    md: "0 18px 60px rgba(0,0,0,0.35)",
  },
  font: {
    sans: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
    serif: 'ui-serif, Georgia, "Times New Roman", Times',
  },
  size: {
    maxMobile: "420px",
  },
});
