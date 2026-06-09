import { useAuth } from "@/contexts/useAuth";
import { Landing } from "./Landing";
import { JobFeed } from "./JobFeed";

export function HomePage() {
  const { isSignedIn } = useAuth();
  return isSignedIn ? <JobFeed /> : <Landing />;
}
