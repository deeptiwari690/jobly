import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SearchBar } from "./SearchBar";
import styles from "./Landing.module.css";

export function Landing() {
  return (
    <div className={styles.landing}>
      <SearchBar />
      <div className={styles.hero}>
        <h1 className={styles.headline}>Your next job starts here</h1>
        <p className={styles.tagline}>Create an account or sign in to see your job feed.</p>
        <Link to="/auth" className={styles.cta}>
          Get Started
          <ArrowRight size={24} />
        </Link>
      </div>
    </div>
  );
}
