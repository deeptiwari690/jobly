import { Outlet } from "react-router";
import { Nav } from "./Nav";
import styles from "./RootLayout.module.css";

export function RootLayout() {
  return (
    <div className={styles.layout}>
      <Nav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
