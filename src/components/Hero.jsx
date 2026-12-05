
import { FaGithub, FaLinkedinIn, FaEnvelope, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <p className="hero-greeting">
          Hello, I'm
        </p>

        <h1>
          Manju <span>Bhargavi</span>
        </h1>

        <h2>
          Aspiring Java Full Stack Developer
        </h2>

        <p className="hero-description">
          I build responsive web applications using Java,
          Spring Boot, React and MySQL. Passionate about
          developing reliable backend systems and
          user-friendly interfaces.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

          <a
            href="/Manju%20Bhargavi%20Kummari%20Resume.pdf"
            download="Manju_Bhargavi_Resume.pdf"
            className="resume-btn"
            >
            <FaDownload />
            Download Resume
            </a>

        </div>

        
        <div className="hero-socials">
          <a
            href="https://github.com/manju-4622"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/manju-bhargavi-272161313/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="mailto:manjubhargavi4622@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>


      </motion.div>

      <div className="hero-glow"></div>

    </section>
  );
}

export default Hero;
