
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Layers3,
  Wrench,
  MonitorSmartphone,
  GitBranch,
  Globe,
  Braces,
} from "lucide-react";

import styles from "./Skills.module.css";

const skillGroups = [
  {
    title: "Frontend Core",
    description: "The foundation of my web development skills.",
    icon: Code2,
    skills: [
      { name: "HTML5", icon: Globe },
      { name: "CSS3", icon: Palette },
      { name: "JavaScript", icon: Braces },
    ],
  },
  {
    title: "Frameworks & Libraries",
    description: "Building dynamic and responsive interfaces.",
    icon: Layers3,
    skills: [
      { name: "React.js", icon: Code2 },
      { name: "Bootstrap 5", icon: MonitorSmartphone },
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Tools I use throughout the development process.",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Globe },
      { name: "VS Code", icon: Code2 },
    ],
  },
  {
    title: "Development Concepts",
    description: "Practices that help me build better web experiences.",
    icon: MonitorSmartphone,
    skills: [
      { name: "Responsive Design", icon: MonitorSmartphone },
      { name: "REST APIs", icon: Globe },
      { name: "API Integration", icon: Braces },
    ],
  },
];

function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <div className="container">
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionLabel}>MY EXPERTISE</span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="row g-4">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;

            return (
              <motion.div
                className="col-md-6"
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.skillCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.groupIcon}>
                      <GroupIcon size={22} />
                    </div>

                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                    </div>
                  </div>

                  <div className={styles.skillList}>
                    {group.skills.map((skill) => {
                      const SkillIcon = skill.icon;

                      return (
                        <div className={styles.skillItem} key={skill.name}>
                          <SkillIcon size={17} />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
