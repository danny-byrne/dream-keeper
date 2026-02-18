import * as styles from "./Button.css";

export function Button({
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
}) {
  return (
    <button
      className={`${styles.base} ${styles.variant[variant]}`}
      {...props}
    />
  );
}
