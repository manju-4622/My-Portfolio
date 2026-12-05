
import { motion } from "framer-motion";
import "../styles/Sections.css";

function About() {
  return (
    <section className="about section" id="about">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </motion.div>

      <div className="about-container">

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>Java Full Stack Developer</h3>

          <p>
            I am a passionate Java Full Stack Developer with a
            B.Tech background in Electrical and Electronics
            Engineering. I have developed a strong interest in
            software development and building real-world
            applications.
          </p>

          <p>
            I have completed Java Full Stack training at DCL,
            where I gained practical knowledge of Java,
            Spring Boot, Spring Security, Hibernate, MySQL
            and React.
          </p>

          <p>
            I enjoy developing backend applications,
            implementing REST APIs and creating responsive
            user interfaces. I am continuously improving
            my technical skills and looking for opportunities
            to contribute to real-world projects.
          </p>

          <a href="/resume.pdf" download className="primary-btn">
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-info">
            <span>Education</span>
            <h3>B.Tech - EEE</h3>
            <p>Annamacharya Institute of Technology and Sciences, Rajampet</p>
          </div>

          <div className="about-info">
            <span>CGPA</span>
            <h3>8.41 / 10</h3>
          </div>

          <div className="about-info">
            <span>Training</span>
            <h3>Java Full Stack</h3>
            <p>DCL Training, Bengaluru</p>
          </div>

          <div className="about-info">
            <span>Career Goal</span>
            <h3>Software Developer</h3>
          </div>
        </motion.div>

      </div>

    </section>
  );
}

export default About;
