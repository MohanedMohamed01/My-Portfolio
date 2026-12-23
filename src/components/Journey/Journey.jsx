
import { motion } from "framer-motion";
import styles from "./Journey.module.css";

const journey = [
  {
    number: "01",
    title: "Web Fundamentals",
    period: "The Beginning",
    description:
      "Started my development journey by learning HTML5 and CSS3, building a strong foundation in web structure, styling, and responsive layouts.",
    technologies: ["HTML5", "CSS3", "Flexbox", "Responsive Design"],
  },
  {
    number: "02",
    title: "JavaScript Development",
    period: "Building Logic",
    description:
      "Learned JavaScript fundamentals and developed interactive web experiences while improving my problem-solving skills.",
    technologies: ["JavaScript", "DOM", "ES6+", "APIs"],
  },
  {
    number: "03",
    title: "React Development",
    period: "Going Further",
    description:
      "Moved into React development, learning component-based architecture, state management, routing, and reusable UI components.",
    technologies: ["React.js", "React Router", "Bootstrap", "CSS Modules"],
  },
  {
    number: "04",
    title: "Real-World Projects",
    period: "Putting Skills Into Practice",
    description:
      "Applied my skills by building complete projects, focusing on responsive interfaces, functionality, clean code, and user experience.",
    technologies: ["E-Commerce", "Dashboards", "Git", "GitHub"],
  },
];

function Journey() {
  return (
    <section className={styles.journey} id="journey">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>MY DEVELOPMENT PATH</span>

          <h2>
            My <span>Journey</span>
          </h2>

          <p>
            Every step has helped me grow as a Front-End Developer
            and build better web experiences.
          </p>
        </div>

        <div className={styles.timeline}>
          {journey.map((item, index) => (
            <motion.div
              key={item.number}
              className={styles.timelineItem}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.timelineNumber}>
                {item.number}
              </div>

              <div className={styles.timelineContent}>
                <span className={styles.period}>{item.period}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className={styles.technologies}>
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
