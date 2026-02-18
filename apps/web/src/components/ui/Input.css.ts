import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const input = style({
  width: "100%",
  borderRadius: vars.radius.lg,
  border: `1px solid ${vars.color.border}`,
  background: "rgba(0,0,0,0.25)",
  color: vars.color.text,
  padding: "12px 14px",
  fontSize: 14,
  outline: "none",
  selectors: {
    "&:focus": { borderColor: "rgba(255,255,255,0.22)" },
    "&::placeholder": { color: "rgba(255,255,255,0.35)" },
  },
});
