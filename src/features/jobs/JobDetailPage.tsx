import { useParams } from "react-router";
import { jobs } from "@/data/jobs";
import { Button } from "@/shared";
import styles from "./JobDetailPage.module.css";

export function JobDetailPage() {
  const { id } = useParams();
  const job = jobs.find((i) => i.id === id);

  if (!job) return <p>Job not found.</p>;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{job.title}</h1>
        <div className={styles.meta}>
          <span>{job.company}</span>
          <span className={styles.separator} aria-hidden>·</span>
          <span>{job.location}</span>
          <span className={styles.separator} aria-hidden>·</span>
          <span>{job.salary}</span>
          <span className={styles.separator} aria-hidden>·</span>
          <span className={styles.badge}>{job.type}</span>
        </div>
        <Button variant="accent">Apply now</Button>
      </div>
      <div className={styles.body}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>About the role</h2>
          <p className={styles.description}>{job.description}</p>
        </div>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Requirements</h2>
          <ul className={styles.requirements}>
            {job.requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
