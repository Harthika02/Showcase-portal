import React from "react";
import { FaBrain, FaCloud, FaCode, FaUsers } from "react-icons/fa";

const values = [
  {
    icon: FaBrain,
    title: "AI-first thinking",
    text: "We use automation and intelligent workflows where they create real business value.",
  },
  {
    icon: FaCode,
    title: "Clean engineering",
    text: "Our teams build scalable applications with maintainable code and practical architecture.",
  },
  {
    icon: FaUsers,
    title: "Client partnership",
    text: "We stay close to goals, timelines, and feedback so every delivery feels aligned.",
  },
  {
    icon: FaCloud,
    title: "Future-ready systems",
    text: "Cloud, data, and modern product practices help our clients grow with confidence.",
  },
];

const milestones = [
  { value: "150+", label: "Clients supported" },
  { value: "500+", label: "Projects delivered" },
  { value: "98%", label: "Client satisfaction" },
  { value: "10+", label: "Years of delivery" },
];

function AboutUs() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">ABOUT SMARTLOGIX AI</span>
          <h1>We build software that helps businesses move faster.</h1>
          <p>
            SmartLogix AI is a technology partner for teams that need reliable
            web platforms, AI solutions, cloud systems, and product experiences
            that are simple to use and ready to scale.
          </p>
        </div>
        <div className="about-hero-panel">
          <span className="about-panel-label">What we do</span>
          <h2>From idea to launch, we turn business needs into polished digital products.</h2>
          <p>
            Strategy, UI/UX, development, integrations, deployment, and long-term
            support all come together under one focused team.
          </p>
        </div>
      </section>

      <section className="about-stats">
        {milestones.map((item) => (
          <div className="about-stat-card" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="about-section">
        <div className="about-section-head">
          <span className="about-eyebrow">OUR APPROACH</span>
          <h2>Practical technology, thoughtful execution.</h2>
          <p>
            We combine product clarity with engineering discipline so every
            project has a clear purpose, a smooth user experience, and strong
            technical foundations.
          </p>
        </div>
        <div className="about-values-grid">
          {values.map(({ icon: Icon, title, text }) => (
            <article className="about-value-card" key={title}>
              <div className="about-value-icon">
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-story">
        <div>
          <span className="about-eyebrow">WHY CLIENTS CHOOSE US</span>
          <h2>We keep delivery clear, collaborative, and measurable.</h2>
        </div>
        <p>
          Our process is built around transparent communication, quick
          iterations, and outcomes that can be seen in real operations. Whether
          it is a live project, success story, or internal platform, we focus on
          solutions that people can trust every day.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
