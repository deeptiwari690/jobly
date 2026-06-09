import { useNavigate } from "react-router";
import { useAuth } from "@/contexts/useAuth";
import { Button } from "@/shared";
import styles from "./AuthPage.module.css";

export function AuthPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  function handleSignIn() {
    signIn();
    navigate("/");
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Sign in to Jobly</h1>
        <p className={styles.subtitle}>Access your personalized job feed and saved listings.</p>
        <Button variant="accent" onClick={handleSignIn}>Sign in</Button>
      </div>
    </div>
  );
}
