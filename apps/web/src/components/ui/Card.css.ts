import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const card = style({
  width: "100%",
  display: "block",
  borderRadius: vars.radius.xl,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  boxShadow: vars.shadow.sm,
  padding: vars.space.md,
});
