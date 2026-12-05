
import { motion } from "framer-motion";
import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiApachemaven,
  SiIntellijidea,
} from "react-icons/si";

import "../styles/Sections.css";

const skillGroups = [
  {
    title: "Backend Development",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "Spring Security", icon: <SiSpringboot /> },
      { name: "Hibernate / JPA", icon: <SiHibernate /> },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Maven", icon: <SiApachemaven /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea /> },
      { name: "VS Code", icon: <FaGithub /> },
    ],
  },
];

function Skills() {
  return (
    <section className="section skills" id="skills">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>Technical <span>Skills</span></h2>
      </motion.div>

      <div className="skills-container">

        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-group"
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >

            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">
                    {skill.icon}
                  </div>

                  <span>{skill.name}</span>
                </div>
              ))}
            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
