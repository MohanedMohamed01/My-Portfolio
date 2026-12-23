
import { motion } from "framer-motion";
import styles from "./About.module.css";

const highlights = [
  {
    number: "01",
    title: "Clean Code",
    description:
      "Writing organized, maintainable, and scalable code with attention to detail.",
  },
  {
    number: "02",
    title: "Creative Thinking",
    description:
      "Turning ideas into modern digital experiences with thoughtful design.",
  },
  {
    number: "03",
    title: "Continuous Growth",
    description:
      "Always learning new technologies and improving development skills.",
  },
];

function About() {
  return (
    <section className={styles.about} id="about">
      <div className="container">
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionLabel}>GET TO KNOW ME</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about who I am and what I do.
          </p>
        </motion.div>

        <div className="row align-items-center g-4">
          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            
<div className={styles.aboutContent}>
  <span className={styles.smallTitle}>
    WHO I AM
  </span>

  <h3>
    Crafting modern web interfaces
    <span> with creativity.</span>
  </h3>

  <p>
    I'm Mohaned Mohamed, a passionate Front-End Developer
    focused on creating modern, responsive, and interactive
    web experiences.
  </p>

  <p>
    I enjoy transforming ideas and designs into functional
    websites using HTML, CSS, JavaScript, and React.js,
    with a strong focus on clean code and user experience.
  </p>

  <p>
    I'm always learning, exploring new technologies, and
    improving my skills by building real-world projects.
  </p>

  <div className={styles.techLine}>
    <span>My main technologies</span>
    <strong>HTML · CSS · JavaScript · React · Bootstrap</strong>
  </div>
</div>

          </motion.div>

          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.highlights}>
              {highlights.map((item, index) => (
                <motion.div
                  className={styles.highlightCard}
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <span className={styles.cardNumber}>
                    {item.number}
                  </span>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <span className={styles.cardArrow}>↗</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
