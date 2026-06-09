import { Search, MapPin } from "lucide-react";
import { type SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import { Button } from "@/shared";
import styles from "./SearchBar.module.css";

export function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const location = searchParams.get("location") ?? "";

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const params: Record<string, string> = {};
    const q = data.get("q") as string;
    const location = data.get("location") as string;

    if (q) params.q = q;
    if (location) params.location = location;

    setSearchParams(params);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputsContainer}>
        <div className={styles.inputGroup}>
          <Search size={18} />
          <input type="text" name="q" defaultValue={q} placeholder="Job title, keywords, or company" />
        </div>
        <div className={styles.inputGroup}>
          <MapPin size={18} />
          <input type="text" name="location" defaultValue={location} placeholder="City, state, or zip code" />
        </div>
      </div>
      <Button type="submit" variant="accent" className={styles.submitButton}>Find jobs</Button>
    </form>
  );
}
