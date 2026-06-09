import { Link } from "react-router";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.subtitle}>The page you're looking for doesn't exist.</p>
      <Link to="/" className={styles.link}>Go home</Link>
    </div>
  );
}
