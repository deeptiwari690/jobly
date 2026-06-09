import { Link, useSearchParams } from "react-router";
import { jobs } from "@/data/jobs";
import { JobCard } from "@/features/jobs/JobCard";
import { SearchBar } from "./SearchBar";
import styles from "./JobFeed.module.css";

export function JobFeed() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const location = searchParams.get("location")?.toLowerCase() ?? "";

  const filtered = jobs.filter((job) => {
    const matchesQ = job.title.toLowerCase().includes(q);
    const matchesLocation = job.location.toLowerCase().includes(location);
    return matchesQ && matchesLocation;
  });

  return (
    <div className={styles.feed}>
      <SearchBar />
      <h1 className={styles.heading}>Jobs for you</h1>
      <div className={styles.results}>
        {filtered.map((job) => (
          <Link key={job.id} to={`/jobs/${job.id}`} className={styles.cardLink}>
            <JobCard job={job} />
          </Link>
        ))}
      </div>
    </div>
  );
}
