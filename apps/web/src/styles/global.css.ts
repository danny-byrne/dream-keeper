import { globalStyle } from "@vanilla-extract/css";
import { vars } from "./theme.css";

globalStyle("html, body", {
  margin: 0,
  padding: 0,
  height: "100%",
  background: vars.color.bg,
  color: vars.color.text,
  fontFamily: vars.font.sans,
});

globalStyle("*", {
  boxSizing: "border-box",
});

globalStyle("button, input", {
  fontFamily: "inherit",
});

globalStyle("a", {
  color: "inherit",
  textDecoration: "none",
});
