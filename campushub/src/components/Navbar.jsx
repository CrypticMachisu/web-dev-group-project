import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function linkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.linkActive}` : styles.link;
}

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.brand}>
          Campus<span className={styles.brandAccent}>Hub</span>
        </NavLink>
        <nav className={styles.links}>
          <NavLink to="/" end className={linkClass}>
            Discover
          </NavLink>
          <NavLink to="/my-events" className={linkClass}>
            My Events
          </NavLink>
          <NavLink to="/dashboard/club-01" className={linkClass}>
            Dashboard
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
