
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";

import "../styles/Sections.css";

function Contact() {

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact" id="contact">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>
      </motion.div>

      <div className="contact-container">

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <h3>Let's work together!</h3>

          <p>
            I'm looking for opportunities as a Java Full Stack
            Developer. Feel free to contact me for job
            opportunities, collaborations or professional
            discussions.
          </p>

          <div className="contact-item">
            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <span>Email</span>
              <a href="mailto:manjubhargavi4622@gmail.com">
                manjubhargavi4622@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <FaLinkedinIn />
            </div>

            <div>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/manju-bhargavi-272161313/"
                target="_blank"
                rel="noreferrer"
              >
                Visit my LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <FaGithub />
            </div>

            <div>
              <span>GitHub</span>
              <a
                href="https://github.com/manju-4622"
                target="_blank"
                rel="noreferrer"
              >
                Visit my GitHub
              </a>
            </div>
          </div>

        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <h3>Send Me a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Manju Bhargavi"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="manjubhargavi4622@gmail.com"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message <FaPaperPlane />
          </button>

        </motion.form>

      </div>

    </section>
  );
}

export default Contact;
