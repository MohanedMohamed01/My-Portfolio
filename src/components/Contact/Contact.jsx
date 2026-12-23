
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageCircle,
} from "lucide-react";
import styles from "./Contact.module.css";

function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have a project in mind or an opportunity to share?
            I'd love to hear from you.
          </p>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>Let's connect</h3>

              <p>
                I'm always open to discussing new projects,
                creative ideas, and opportunities to grow
                as a Front-End Developer.
              </p>

              <a
                href="mailto:mohaned.mohamed7788@gmail.com"
                className={styles.contactItem}
              >
                <span className={styles.iconBox}>
                  <Mail size={20} />
                </span>

                <span>
                  <small>Email Me</small>
                  <strong>mohaned.mohamed7788@gmail.com</strong>
                </span>
              </a>

              <a
                href="https://github.com/MohanedMohamed01"
                target="_blank"
                rel="noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.iconBox}>
                  <span className={styles.socialText}>GH</span>
                </span>

                <span>
                  <small>GitHub</small>
                  <strong>Explore My Work</strong>
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/mohaned-mohamed-317564335"
                target="_blank"
                rel="noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.iconBox}>
                  <span className={styles.socialText}>in</span>
                </span>

                <span>
                  <small>LinkedIn</small>
                  <strong>Connect With Me</strong>
                </span>
              </a>

              <a
                href="https://wa.me/201035223150"
                target="_blank"
                rel="noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.iconBox}>
                  <MessageCircle size={20} />
                </span>
              
                <span>
                  <small>WhatsApp</small>
                  <strong>Chat With Me</strong>
                </span>
              </a>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              className={styles.contactMessage}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className={styles.messageIcon}>
                <MessageCircle size={28} />
              </span>

              <h3>Have an idea?</h3>

              <p>
                Let's turn your idea into a modern and engaging
                web experience.
              </p>

              <a
                href="https://wa.me/201035223150"
                className={styles.sendButton}
              >
                Get In Touch
                <Send size={17} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
