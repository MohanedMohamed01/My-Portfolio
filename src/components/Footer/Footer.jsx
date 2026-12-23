
import { Heart } from "lucide-react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <a href="#home" className={styles.logo}>
            <span className={styles.logoLetter}>M</span>

            <span className={styles.logoText}>
              <span className={styles.logoName}>Mohaned</span>
              <span className={styles.logoRole}>Front-End</span>
            </span>
          </a>

          <p>
            Designing and building modern web experiences
            with passion and creativity.
          </p>

          <div className={styles.divider}></div>

          <div className={styles.bottom}>
            <span>
              © {new Date().getFullYear()} Mohaned Mohamed.
              All rights reserved.
            </span>

            <span className={styles.madeWith}>
              Made with <Heart size={14} fill="currentColor" /> by Mohaned
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
