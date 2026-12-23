
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";
import cvFile from "../../assets/cv/Mohaned-Mohamed-CV.pdf";
import { useState } from "react";
import { Download, Check } from "lucide-react";

const codeLines = [
  <><span className={styles.purple}>const</span> <span className={styles.blue}>developer</span> = {"{"}</>,
  <>&nbsp;&nbsp;name: <span className={styles.green}>"Mohaned Mohamed"</span>,</>,
  <>&nbsp;&nbsp;role: <span className={styles.green}>"Front-End Developer"</span>,</>,
  <>&nbsp;&nbsp;skills: [<span className={styles.green}>"React"</span>, <span className={styles.green}>"JavaScript"</span>],</>,
  <>&nbsp;&nbsp;passion: <span className={styles.green}>"Building Web Apps"</span>,</>,
  <>{"};"}</>,
  <></>,
  <><span className={styles.purple}>function</span> <span className={styles.yellow}>buildFuture</span>() {"{"}</>,
  <>&nbsp;&nbsp;<span className={styles.purple}>return</span> <span className={styles.green}>"Let's create something great!"</span>;</>,
  <>{"}"}</>,
  <></>,
  <><span className={styles.comment}>// Turning ideas into reality.</span></>,
];

function Hero() {
  const [downloaded, setDownloaded] = useState(false);

const handleDownload = () => {
  setDownloaded(true);

  setTimeout(() => {
    setDownloaded(false);
  }, 3000);
};
  return (
    <section className={styles.hero} id="home">
      <div className="container">
        <div className={`row align-items-center ${styles.heroRow}`}>
          {/* Text Content */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.content}>
              <div className={styles.availability}>
                <span className={styles.statusDot}></span>
                Available for opportunities
              </div>

              <p className={styles.intro}>Hello, I'm</p>

              <h1 className={styles.name}>
                Mohaned <span>Mohamed</span>
              </h1>

              <h2 className={styles.role}>
                Front-End <span>Developer</span>
              </h2>

              <p className={styles.description}>
                I build modern, responsive, and user-friendly web applications.
                Passionate about turning creative ideas into real digital
                experiences through clean code and thoughtful design.
              </p>

              <div className={styles.actions}>
                <a
                  href={cvFile}
                  download="Mohaned-Mohamed-CV.pdf"
                  className={`${styles.cvButton} ${downloaded ? styles.downloaded : ""}`}
                  onClick={handleDownload}
                >
                  {downloaded ? <Check size={18} /> : <Download size={18} />}
                
                  {downloaded ? "CV Downloaded!" : "Download CV"}
                </a>
                <a href="#projects" className={styles.primaryBtn}>
                  Explore My Work
                  <ArrowRight size={18} />
                </a>


                <a href="#contact" className={styles.secondaryBtn}>
                  Let's Talk
                </a>
              </div>

              <div className={styles.socials}>
                <a
                  href="https://github.com/MohanedMohamed01"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  GH
                </a>
                
                <a
                  href="https://www.linkedin.com/in/mohaned-mohamed-317564335"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
          </motion.div>

          {/* Code Editor */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.visual}>
              <div className={styles.glow}></div>

              <div className={styles.codeWindow}>
                <div className={styles.windowHeader}>
                  <div className={styles.windowDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className={styles.fileName}>
                    <span className={styles.fileIcon}>{"</>"}</span>
                    developer.js
                  </div>

                  <div className={styles.headerRight}>
                    <span></span>
                  </div>
                </div>

                <div className={styles.editorBody}>
                  <div className={styles.sidebar}>
                    <span className={styles.activeFile}>JS</span>
                    <span>EX</span>
                    <span>Git</span>
                  </div>

                  <div className={styles.codeContent}>
                    <div className={styles.codeTab}>
                      <span className={styles.tabIndicator}></span>
                      developer.js
                      <span className={styles.tabClose}>×</span>
                    </div>

                    <div className={styles.codeLines}>
                      {codeLines.map((line, index) => (
                        <div className={styles.codeLine} key={index}>
                          <span className={styles.lineNumber}>
                            {index + 1}
                          </span>
                          <span className={styles.lineCode}>{line}</span>
                        </div>
                      ))}

                      <div className={styles.cursorLine}>
                        <span className={styles.lineNumber}>13</span>
                        <span className={styles.cursor}></span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.windowFooter}>
                  <span>● JavaScript</span>
                  <span>UTF-8</span>
                  <span>Ln 13, Col 1</span>
                </div>
              </div>

              <div className={styles.floatingCard}>
                <span className={styles.floatingIcon}>{"{ }"}</span>
                <div>
                  <strong>Clean Code</strong>
                  <small>Built with passion</small>
                </div>
              </div>

              <div className={styles.floatingBadge}>
                <span>✦</span> Creative Developer
              </div>
            </div>
          </motion.div>
        </div>

        <a href="#about" className={styles.scrollDown}>
          <span>Scroll to explore</span>
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
