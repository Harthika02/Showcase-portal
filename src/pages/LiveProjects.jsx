import React, { useState } from "react";
import ai from "../assets/ai.jpeg";
import ecommerce from "../assets/ecommerce.jpeg";
import hrms from "../assets/hrms.jpeg";
import lms from "../assets/lms.jpeg";
import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpeg";
import pic3 from "../assets/pic3.jpeg";
import rep from "../assets/rep.jpeg";
import saas from "../assets/saas.jpeg";


const filters = ["All Projects", "Web Development", "Mobile Apps", "AI & ML", "Cloud Solutions"];

const projects = [
  {
    title: "SaaS Platform",
    desc: "A complete SaaS platform for subscription management, analytics and reporting.",
    tag: "Web Development",
    gradient: "linear-gradient(135deg,#4338ca,#7c3aed)",
    image: saas
  },
  {
    title: "E-Commerce Website",
    desc: "Full-featured eCommerce solution with payment gateway and order tracking.",
    tag: "Web Development",
    gradient: "linear-gradient(135deg,#0f172a,#334155)",
    image: ecommerce
  },
  {
    title: "AI Chat Assistant",
    desc: "AI-powered chatbot for businesses to automate customer support.",
    tag: "AI & ML",
    gradient: "linear-gradient(135deg,#f1f5f9,#e2e8f0)",
    image: ai
  },
  {
    title: "HRMS Solution",
    desc: "Human Resource Management System with attendance, payroll and performance.",
    tag: "Web Development",
    gradient: "linear-gradient(135deg,#f8fafc,#e2e8f0)",
    image: hrms
  },
  {
    title: "Learning Management System",
    desc: "E-learning platform with courses, quizzes and certifications.",
    tag: "Web Development",
    gradient: "linear-gradient(135deg,#0f172a,#1e293b)",
    image: lms
  },
  {
    title: "Real Estate Platform",
    desc: "Real estate listing and property management platform with advanced search.",
    tag: "Web Development",
    gradient: "linear-gradient(135deg,#334155,#0f172a)",
    image: rep
  },
];

const reviews = [
  {
    source: "Google",
    color: "#4285F4",
    rating: "5.0",
    text: "SmartLogix AI has been an incredible technology partner. The project was delivered on time with great quality.",
    name: "Neha.",
    role: "Founder, Appex Inc.",
    image: pic1
  },
  {
    source: "Clutch",
    color: "#e2492c",
    rating: "4.9",
    text: "Professional, skilled and responsive team. Highly recommended for any software development needs.",
    name: "Sarah Mitchell",
    role: "Product Manager",
    image: pic2
  },
  {
    source: "GoodFirms",
    color: "#2563eb",
    rating: "5.0",
    text: "Their AI solutions have improved our business efficiency by 40%. Great experience working with them!",
    name: "David Lee",
    role: "COO, TechNova",
    image: pic2
  },
  {
    source: "Trustpilot",
    color: "#00b67a",
    rating: "4.8",
    text: "Excellent service, clear communication and top-notch development. Will work with them again.",
    name: "priya",
    role: "CEO, GrowBiz",
    image: pic3
  },
];

export default function LiveProjects() {
  const [active, setActive] = useState("All Projects");

  const visible =
    active === "All Projects" ? projects : projects.filter((p) => p.tag === active);

  return (
    <div className="lp-page">
      <h1>Live Projects</h1>
      <p className="lp-subtitle">Explore some of the projects our team is currently working on.</p>

      <div className="lp-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={`lp-filter-btn ${active === f ? "active" : ""}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="lp-grid">
        {visible.map((p) => (
          <div className="lp-card" key={p.title}>
             <div className="ss-case-images">
                <img src={p.image} alt={p.title} className="ss-case-img"/>
                </div>
            <div className="lp-card-body">
              <div className="lp-card-head">
                <h3>{p.title}</h3>
                <span className="lp-live-dot">
                  <i /> Live
                </span>
              </div>
              <p>{p.desc}</p>
              <a href="#!" className="lp-view-link">
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="lp-view-all-wrap">
        <button className="lp-view-all-btn">View All Live Projects</button>
      </div>

      <section className="lp-reviews">
        <span className="lp-reviews-eyebrow">◆ WHAT CLIENTS SAY</span>
        <h2>Reviews &amp; Ratings</h2>
        <p className="lp-subtitle">Trusted by startups and enterprises worldwide.</p>

        <div className="lp-review-grid">
          {reviews.map((r) => (
            <div className="lp-review-card" key={r.source}>
              <div className="lp-review-source" style={{ color: r.color }}>
                {r.source}
              </div>
              <div className="lp-review-rating">
                <span className="lp-stars">★★★★★</span>
                <span className="lp-rating-num">{r.rating}</span>
              </div>
              <p>{r.text}</p>
              <div className="lp-reviewer">
                <div className="ss-employee-avatar">
                        <img src={r.image} alt={r.name} />
                 </div>
                <div>
                  <div className="lp-reviewer-name">{r.name}</div>
                  <div className="lp-reviewer-role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lp-view-all-wrap">
          <button className="lp-view-all-btn">View More Reviews</button>
        </div>
      </section>
    </div>
  );
}
