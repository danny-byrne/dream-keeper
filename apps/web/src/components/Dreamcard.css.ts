import { style } from "@vanilla-extract/css";
import { vars } from "../styles/theme.css";

export const cardButton = style({
  width: "100%",
  display: "block",
  justifySelf: "stretch",
  alignSelf: "stretch",
  textAlign: "left",
  background: "transparent",
  border: "none",
  padding: 0,
  cursor: "pointer",
});

export const title = style({
  fontFamily: vars.font.serif,
  fontSize: 18,
  lineHeight: 1.2,
  margin: 0,
});

export const metaRow = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 10,
  marginTop: 6,
  color: vars.color.textMuted,
  fontSize: 12,
});

export const indicators = style({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  color: vars.color.textMuted,
});

export const snippet = style({
  marginTop: 12,
  color: vars.color.text,
  fontSize: 14,
  lineHeight: 1.45,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});
