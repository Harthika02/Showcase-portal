import React from "react";
import image1 from "../assets/image1.webp";
import image2 from "../assets/image2.webp";
import image3 from "../assets/image3.jpeg";
import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpeg";
import pic3 from "../assets/pic3.jpeg";


const testimonials = [
  {
    quote:
      "Smartlogixs transformed our business with a robust eCommerce platform that increased our online sales by 300%.",
    name: "Anita Sharma",
    role: "CEO, UrbanStyle",
    initials: "US",
  },
  {
    quote:
      "Their team delivered beyond our expectations. The new system improved our operational efficiency by 70%.",
    name: "Rohit Mehta",
    role: "CTO, FitLife India",
    initials: "FitLife",
  },
];

const stats = [
  { icon: "🚀", value: "500+", label: "Projects Completed", bg: "#e8f0fe" },
  { icon: "🙂", value: "98%", label: "Client Satisfaction", bg: "#e6f7ec" },
  { icon: "👥", value: "150+", label: "Happy Clients", bg: "#ede7f9" },
  { icon: "🏆", value: "10+", label: "Years of Excellence", bg: "#fdeecb" },
];

const caseStudies = [
  {
    company: "UrbanStyle - eCommerce Platform",
    desc: "We built a scalable eCommerce platform with modern UX and advanced features.",
    metric: "300%",
    metricLabel: "Increase in Sales",
    badge: "US",
    image: image1
  },
  {
    company: "FinEdge - Financial Dashboard",
    desc: "We developed a real-time financial dashboard that improved data visibility.",
    metric: "70%",
    metricLabel: "Efficiency Improved",
    badge: "FE",
    image: image2
  },
  {
    company: "FitLife India - Mobile App",
    desc: "We delivered a feature-rich mobile app that enhanced user engagement.",
    metric: "250%",
    metricLabel: "User Engagement",
    badge: "FL",
    image: image3
  },
];

const clients = [
  "UrbanStyle",
  "FitLife",
  "FinEdge",
  "travelio",
  "EduSmart",
  "HealthPlus",
  "Roopkart",
];

const employees = [
  {
    quote:"Smartlogixs gave me the freedom to learn, innovate and grow. I started as a developer and now lead a team of amazing engineers.",
    name: "Harthika",
    role: "Team Lead - Development",
    years: "5 Years with Us",
    image: pic1
  },
  {
    quote:
      "The supportive culture and challenging projects helped me enhance my skills and build a rewarding career.",
    name: "Shekar",
    role: "Project Manager",
    years: "4 Years with Us",
    image: pic2
  },
  {
    quote:
      "Working here has been an incredible journey. I've grown professionally and personally with every opportunity.",
    name: "Shiva",
    role: "UI/UX Designer",
    years: "3 Years with Us",
    image: pic3
  },
];

export default function SuccessStories() {
  return (
    <div className="ss-page">
      <header className="ss-hero">
        <div className="ss-hero-left">
          <span className="ss-eyebrow">SUCCESS STORIES</span>
          <h1>Real Stories. Real Success.</h1>
          <p>
            We partner with businesses to build innovative solutions that
            drive growth, efficiency and long-term success.
          </p>
          <button className="ss-btn-light">View All Case Studies →</button>
        </div>
        <div className="ss-hero-right">
          {testimonials.map((t) => (
            <div className="ss-quote-card" key={t.name}>
              <span className="ss-quote-mark">“</span>
              <p>{t.quote}</p>
              <div className="ss-stars">★★★★★</div>
              <div className="ss-person">
                <div className="ss-avatar">{t.initials}</div>
                <div>
                  <div className="ss-person-name">{t.name}</div>
                  <div className="ss-person-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </header>

      <section className="ss-stats">
        {stats.map((s, i) => (
          <React.Fragment key={s.label}>
            <div className="ss-stat">
              <div className="ss-stat-icon" style={{ background: s.bg }}>
                {s.icon}
              </div>
              <div>
                <div className="ss-stat-value">{s.value}</div>
                <div className="ss-stat-label">{s.label}</div>
              </div>
            </div>
            {i < stats.length - 1 && <div className="ss-stat-divider" />}
          </React.Fragment>
        ))}
      </section>

      <section className="ss-section">
        <div className="ss-section-head">
          <h2>Featured Success Stories</h2>
          <a href="#!">View All Case Studies →</a>
        </div>
        <div className="ss-case-grid">
          {caseStudies.map((c) => (
            <div className="ss-case-card" key={c.company}>
              <div className="ss-case-images">
               <div className="ss-case-images">
                    <img src={c.image}alt={c.company} className="ss-case-img" />
                </div>
              </div>
              <div className="ss-case-body">
                <div className="ss-case-badge">{c.badge}</div>
                <div className="ss-case-text">
                  <h3>{c.company}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
              <div className="ss-case-metric">
                <span>{c.metric} ↗</span>
                <small>{c.metricLabel}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ss-trusted">
        <span className="ss-trusted-label">TRUSTED BY BUSINESSES WORLDWIDE</span>
        <div className="ss-trusted-row">
          <button className="ss-arrow">‹</button>
          {clients.map((c) => (
            <span className="ss-client" key={c}>
              {c}
            </span>
          ))}
          <button className="ss-arrow">›</button>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-section-head">
          <h2>Employee Success Stories</h2>
          <a href="#!">View All Stories →</a>
        </div>
        <div className="ss-employee-grid">
          {employees.map((e) => (
            <div className="ss-employee-card" key={e.name}>
            <div className="ss-employee-top">
                    <div className="ss-employee-avatar">
                        <img src={e.image} alt={e.name} />
                    </div>
                    <span className="ss-quote-mark small">“</span>
                    </div>
              <p>{e.quote}</p>
              <div className="ss-employee-footer">
                <div>
                  <div className="ss-person-name">{e.name}</div>
                  <div className="ss-person-role">{e.role}</div>
                </div>
                <span className="ss-years-badge">{e.years}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ss-cta">
        <div className="ss-cta-left">
          <span className="ss-cta-icon">➤</span>
          <div>
            <div className="ss-cta-title">Let's create your success story together!</div>
            <div className="ss-cta-sub">
              Share your idea with us and we'll build a solution that drives real results.
            </div>
          </div>
        </div>
        <button className="ss-btn-light">Get Started Today →</button>
      </section>
    </div>
  );
}
