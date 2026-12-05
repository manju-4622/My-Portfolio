
import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import "../styles/Sections.css";

const educationDetails = [
  {
    icon: <FaGraduationCap />,
    category: "EDUCATION",
    title: "Bachelor of Technology (B.Tech)",
    institution: "Annamacharya Institute of Technology and Sciences, Rajampet",
    field: "Electrical and Electronics Engineering",
    score: "CGPA: 8.41 / 10",
  },
  {
    icon: <FaLaptopCode />,
    category: "PROFESSIONAL TRAINING",
    title: "Java Full Stack Development",
    institution: "DCL Training, Bengaluru",
    field: "Practical training in Java Full Stack Development",
    score: "Technical Training",
  },
];

function Education() {
  return (
    <section className="section education" id="education">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>MY BACKGROUND</p>
        <h2>Education & <span>Training</span></h2>
      </motion.div>

      <div className="education-container">

        {educationDetails.map((item, index) => (
          <motion.div
            className="education-card"
            key={item.title}
            initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="education-icon">
              {item.icon}
            </div>

            <div className="education-content">
              <span className="education-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>

              <p className="education-institution">
                {item.institution}
              </p>

              <p>{item.field}</p>

              <div className="education-score">
                {item.score}
              </div>
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Education;
