import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const base = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  borderRadius: vars.radius.lg,
  padding: "10px 14px",
  fontSize: 14,
  cursor: "pointer",
  transition:
    "transform 120ms ease, background 120ms ease, border-color 120ms ease",
  selectors: {
    "&:active": { transform: "scale(0.98)" },
    "&:disabled": { opacity: 0.6, cursor: "not-allowed" },
  },
});

export const variant = styleVariants({
  primary: {
    background: vars.color.surface2,
    border: `1px solid ${vars.color.border}`,
    color: vars.color.text,
    selectors: {
      "&:hover": { background: "rgba(255,255,255,0.08)" },
    },
  },
  ghost: {
    background: "transparent",
    border: "1px solid transparent",
    color: vars.color.textMuted,
    selectors: {
      "&:hover": { background: vars.color.surface },
    },
  },
});
