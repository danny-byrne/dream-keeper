import * as styles from "./Card.css";

export function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={styles.card} {...props} />;
}
