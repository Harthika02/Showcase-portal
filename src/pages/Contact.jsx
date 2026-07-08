import React from "react";
import { FaEnvelope, FaLinkedinIn, FaLocationDot, FaPhone } from "react-icons/fa6";

const contactCards = [
  {
    icon: FaEnvelope,
    title: "Email us",
    text: "hello@smartlogix.ai",
    href: "",
  },
  {
    icon: FaPhone,
    title: "Call us",
    text: "+91 98765 432**",
    href: "tel:+9198765432**",
  },
  {
    icon: FaLinkedinIn,
    title: "LinkedIn",
    text: "Connect with SmartLogix AI",
    href: "https://www.linkedin.com",
  },
];

function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div>
          <span className="contact-eyebrow">CONTACT US</span>
          <h1>Tell us what you want to build.</h1>
          <p>
            Share your project idea, business challenge, or hiring need. Our
            team will help you find the right next step.
          </p>
        </div>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <h2>Let’s start a conversation.</h2>
          <p>
            Whether you need a web app, AI automation, cloud solution, or a
            complete product team, we would love to understand your goals.
          </p>

          <div className="contact-card-list">
            {contactCards.map(({ icon: Icon, title, text, href }) => (
              <a className="contact-card" href={href} key={title}>
                <span className="contact-card-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </a>
            ))}
          </div>

          <div className="contact-location">
            <FaLocationDot aria-hidden="true" />
            <div>
              <strong>Office</strong>
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <div className="contact-form-row">
            <label>
              Full name
              <input type="text" name="name" placeholder="Enter your name" />
            </label>
            <label>
              Email address
              <input type="email" name="email" placeholder="Enter your email" />
            </label>
          </div>

          <label>
            Project type
            <select name="projectType" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Web Development</option>
              <option>AI & ML Solution</option>
              <option>Cloud Solution</option>
              <option>Mobile App</option>
              <option>Dedicated Team</option>
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="6"
              placeholder="Tell us about your goals, timeline, and requirements"
            />
          </label>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
