import { style } from "@vanilla-extract/css";
import { vars } from "./styles/theme.css";

export const shell = style({
  minHeight: "100dvh",
  background: vars.color.bg,
});

export const container = style({
  maxWidth: vars.size.maxMobile,
  margin: "0 auto",
  padding: vars.space.md,
});

export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.space.sm,
  marginBottom: vars.space.md,
});

export const brand = style({
  display: "grid",
  gap: 2,
});

export const brandTitle = style({
  fontFamily: vars.font.serif,
  fontSize: 22,
  lineHeight: 1.1,
  margin: 0,
});

export const brandSub = style({
  fontSize: 12,
  color: vars.color.textMuted,
});

export const stack = style({
  display: "grid",
  gap: vars.space.sm,
  width: "100%",
  justifySelf: "stretch",
  alignSelf: "stretch",
  textAlign: "left",
  background: "transparent",
  border: "none",
  padding: 0,
  cursor: "pointer",
});
