
import { ExternalLink } from "lucide-react";
import styles from "./Projects.module.css";

import belmasryImage from "../../assets/images/belMasry.png";
import stepxImage from "../../assets/images/step.x.png";
import paperflowImage from "../../assets/images/paperFlow.png";

const projects = [
  {
    number: "01",
    name: "BelMasry",
    category: "E-Commerce Website",
    description:
      "An Arabic e-commerce platform featuring product browsing, shopping cart, user authentication, and a complete shopping experience.",
    technologies: ["React", "JavaScript", "Bootstrap", "CSS Modules"],
    image: belmasryImage,
    demo: "https://bel-masry-snowy.vercel.app",
    github: "https://github.com/MohanedMohamed01/BL_MASRY",
  },
  {
    number: "02",
    name: "STEP.X",
    category: "Shoes E-Commerce",
    description:
      "A modern shoe shopping experience with product browsing, category filtering, search functionality, and responsive layouts.",
    technologies: ["React", "JavaScript", "API", "CSS"],
    image: stepxImage,
    demo: "https://step-x.vercel.app",
    github: "https://github.com/MohanedMohamed01/STEP.X",
  },
  {
    number: "03",
    name: "PaperFlow",
    category: "Invoice Management System",
    description:
      "A paper purchase and invoice management system designed to organize customers, employees, vehicles, paper types, and daily invoice operations.",
    technologies: ["React", "JavaScript", "CSS Modules", "Local Storage"],
    image: paperflowImage,
    demo: "https://paper-flow-ten.vercel.app",
    github: "https://github.com/MohanedMohamed01/PaperFlow.git",
  },
];

function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>MY WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A selection of projects I've built to turn ideas into
            functional and engaging web experiences.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.number}>
              <article className={styles.projectCard}>
                <div className={styles.preview}>
                  <img
                    src={project.image}
                    alt={`${project.name} Website Preview`}
                    className={styles.projectImage}
                  />
                </div>

                <div className={styles.projectInfo}>
                  <div className={styles.projectTop}>
                    <span className={styles.projectNumber}>
                      {project.number}
                    </span>

                    <span className={styles.projectCategory}>
                      {project.category}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className={styles.technologies}>
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className={styles.projectLinks}>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span className={styles.githubIcon}>GH</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
