
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Sections.css";

const projects = [
  {
    title: "CinemaBook",
    subtitle: "Cinema Ticket Booking System",
    description:
      "A full-stack cinema ticket booking application that allows customers to browse movies, select seats, book tickets and manage bookings. Admins can manage movies and view booking details.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "React",
    ],
    github: "https://github.com/manju-4622/Cinema-Ticket-Booking-System",
    number: "01",
  },
  {
    title: "Student Management System",
    subtitle: "Student Information Management",
    description:
      "A full-stack web application that manages student information through CRUD operations. Developed REST APIs using Spring Boot and integrated them with a React frontend and MySQL database.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "React",
    ],
    github: "https://github.com/manju-4622/student-management-system",
    number: "02",
  },
];

function Projects() {
  return (
    <section className="section projects" id="projects">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </motion.div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-content">
              <p className="project-subtitle">
                {project.subtitle}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`View ${project.title} GitHub repository`}
                >
                  <FaGithub /> GitHub Code
                </a>

                <a
                  href="#contact"
                  className="project-link"
                >
                  <FaExternalLinkAlt /> Contact Me
                </a>

              </div>
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
