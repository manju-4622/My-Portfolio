
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Footer Brand */}
        <div className="footer-brand">
          <h2>
            Manju <span>Bhargavi</span>
          </h2>

          <p>Java Full Stack Developer</p>

          <p className="footer-description">
            Building modern web applications with Java,
            Spring Boot and React.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Connect With Me</h3>

          <div className="social-icons">
            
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
            <FaLinkedin />
          </a>

          <a
            href="mailto:manjubhargavi4622@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

          </div>

          <p>Let's connect and build something great!</p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {currentYear} Manju Bhargavi.
          All Rights Reserved.
        </p>

        <a href="#home" className="back-to-top" aria-label="Back to top">
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
