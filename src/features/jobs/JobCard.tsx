import { Bookmark } from "lucide-react";
import { Button } from "@/shared";
import type { Job } from "@/data/jobs";
import styles from "./JobCard.module.css";

type Props = {
  job: Job;
};

export function JobCard({ job }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.info}>
          <h2 className={styles.title}>{job.title}</h2>
          <p className={styles.company}>{job.company}</p>
        </div>
        <Button variant="ghost" aria-label="Save job">
          <Bookmark size={18} />
        </Button>
      </div>
      <div className={styles.meta}>
        <span>{job.location}</span>
        <span className={styles.separator} aria-hidden>·</span>
        <span>{job.salary}</span>
        <span className={styles.separator} aria-hidden>·</span>
        <span className={styles.badge}>{job.type}</span>
      </div>
    </div>
  );
}
