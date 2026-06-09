import { useRef, useEffect, useState } from "react";
import { Bookmark, MessageSquare, Bell, User, Menu, X, ChevronRight } from "lucide-react";
import { NavLink, Link } from "react-router";
import { useAuth } from "@/contexts/useAuth";
import Logo from "@/assets/logo.svg?react";
import { Button } from "@/shared";
import styles from "./Nav.module.css";

export function Nav() {
  const { isSignedIn } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  function openMenu() {
    setIsMenuOpen(true);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (isMenuOpen) {
      menuRef.current?.showModal();
    } else {
      menuRef.current?.close();
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav className={styles.nav}>
        <Link to="/" className={styles.logoLink}>
          <Logo height={32} />
        </Link>
        <div className={styles.actions}>
          {isSignedIn ? (
            <>
              <NavLink
                to="/saved"
                className={({ isActive }) =>
                  `${styles.iconLink} ${styles.desktopOnly} ${isActive ? styles.activeLink : ""}`
                }
              >
                <Bookmark />
              </NavLink>
              <NavLink
                to="/messages"
                className={({ isActive }) => `${styles.iconLink} ${isActive ? styles.activeLink : ""}`}
              >
                <MessageSquare />
              </NavLink>
              <NavLink
                to="/notifications"
                className={({ isActive }) => `${styles.iconLink} ${isActive ? styles.activeLink : ""}`}
              >
                <Bell />
              </NavLink>
              <Button className={styles.desktopOnly} variant="ghost">
                <User />
              </Button>
            </>
          ) : (
            <Link to="/auth" className={styles.signInLink}>
              Sign in
            </Link>
          )}
          <Link to="/dashboard/new" className={`${styles.postJobLink} ${styles.desktopOnly}`}>
            Post Job
          </Link>
          {isSignedIn && (
            <Button className={styles.menuButton} variant="ghost" aria-label="open-menu" onClick={openMenu}>
              <Menu size={24} />
            </Button>
          )}
        </div>
      </nav>
      <dialog
        ref={menuRef}
        className={styles.mobileMenu}
        onClose={closeMenu}
        onClick={(e) => {
          if (e.target === menuRef.current) closeMenu();
        }}
      >
        <div className={styles.content}>
          <Button variant="ghost" className={styles.closeButton} onClick={closeMenu} aria-label="Close menu">
            <X size={24} />
          </Button>

          <nav className={styles.menuNav}>
            <Link to="/" className={styles.menuItem} onClick={closeMenu}>
              Home <ChevronRight size={18} />
            </Link>
            {isSignedIn && (
              <>
                <Link to="/profile" className={styles.menuItem} onClick={closeMenu}>
                  Profile <ChevronRight size={18} />
                </Link>
                <Link to="/saved" className={styles.menuItem} onClick={closeMenu}>
                  My Jobs <ChevronRight size={18} />
                </Link>
                <Link to="/settings" className={styles.menuItem} onClick={closeMenu}>
                  Settings <ChevronRight size={18} />
                </Link>
                <button className={styles.menuItem} onClick={closeMenu}>
                  Sign out <ChevronRight size={18} />
                </button>
              </>
            )}
            {!isSignedIn && (
              <Link to="/auth" className={styles.menuItem} onClick={closeMenu}>
                Sign in <ChevronRight size={18} />
              </Link>
            )}
          </nav>
        </div>
      </dialog>
    </>
  );
}
