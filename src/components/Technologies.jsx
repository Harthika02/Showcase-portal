import React from "react";
import "./Technologies.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaAws,
} from "react-icons/fa";

function Technologies() {
  const technologies = [
    { name: "HTML5", icon: <FaHtml5 style={{ color: "#E34F26" }} /> },
    { name: "CSS3", icon: <FaCss3Alt style={{ color: "#1572B6" }} /> },
    { name: "JavaScript", icon: <FaJs style={{ color: "#F7DF1E" }} /> },
    { name: "React.js", icon: <FaReact style={{ color: "#61DAFB" }} /> },
    { name: "Node.js", icon: <FaNodeJs style={{ color: "#339933" }} /> },
    { name: "Python", icon: <FaPython style={{ color: "#3776AB" }} /> },
    { name: "Java", icon: <FaJava style={{ color: "#F89820" }} /> },
    { name: "SQL", icon: <FaDatabase style={{ color: "#336791" }} /> },
    { name: "Git", icon: <FaGitAlt style={{ color: "#F05032" }} /> },
    { name: "AWS", icon: <FaAws style={{ color: "#FF9900" }} /> },
  ];

  return (
    <section className="tech-section">
      <p className="sub-title">OUR EXPERTISE</p>

      <h2 className="title">Technologies We Work With</h2>

      <p className="description">
        We use modern technologies and frameworks to build secure,
        scalable, and high-performance web applications for businesses.
      </p>

      <div className="tech-grid">
        {technologies.map((tech, index) => (
          <div className="tech-card" key={index}>
            <div className="tech-icon">{tech.icon}</div>
            <h4>{tech.name}</h4>
          </div>
        ))}
      </div>

      <div className="btn-box">
        <button className="view-btn">
          View All Technologies
        </button>
      </div>
    </section>
  );
}

export default Technologies;