
import { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Let's Talk", href: "#contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <nav className="container-fluid px-3 px-md-4">
        <div className={styles.navbar}>
          <a href="#home" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoLetter}>M</span>

            <span className={styles.logoText}>
              <span className={styles.logoName}>Mohaned</span>
              <span className={styles.logoRole}>Front-End</span>
            </span>
          </a>

          <div className={styles.desktopLinks}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={styles.navLink}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            className={styles.menuButton}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        <div
          className={`${styles.mobileMenu} ${
            isOpen ? styles.mobileMenuOpen : ""
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={styles.mobileLink}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
