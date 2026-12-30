
import styles from "./Header.module.css";
import logo from "../../../assets/logo.png";
import { Mail } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Art", to: "/art" },
  { label: "Blog", to: "/blog" },
  { label: "Docs", to: "/documentation" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <Link
          to="/"
          className={styles.logoLink}
          aria-label="Mari Hirota Home"
        >
          <img
            src={logo}
            alt="Mari Hirota logo"
            width={1024}
            height={1024}
            fetchPriority="high"
          />
        </Link>

        <nav
          className={styles.nav}
          aria-label="Main navigation"
        >
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `${styles.navLink} ${
                      isActive ? styles.activeLink : ""
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={styles.activeFlower}
                        >
                          ✿
                        </span>
                      )}
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className={styles.contactButton}
        >
          <span>Contact</span>
          <Mail size={18} strokeWidth={2.2} />
        </a>
      </div>
    </header>
  );
}
