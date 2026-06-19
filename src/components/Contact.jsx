import "../Styles/Contact.css";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFileDownload,
} from "react-icons/fa";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-header">

        <span className="contact-tag">
          CONTACT
        </span>

        <h2 className="contact-title">
          Let's Build Something Amazing
        </h2>

        <p className="contact-subtitle">
          Open to Software Engineering, AI Engineering,
          Data Science and Full Stack Development opportunities.
        </p>

      </div>

      <div className="contact-container">

        {/* LEFT */}

        <div className="contact-info-card">

          <h3>Get In Touch</h3>

          <div className="contact-items">

            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>dev.prasath2842@gmail.com</span>
            </div>

            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+91 9789581669</span>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Erode, Tamil Nadu, India</span>
            </div>

          </div>

          <div className="social-buttons">

            <a
              href="https://www.linkedin.com/in/dev-prasath-rp"
              target="_blank"
              rel="noreferrer"
              className="social-btn linkedin-btn"
            >
              <FaLinkedin />
              LinkedIn
            </a>

            <a
              href="https://github.com/PrAsAnTh28402"
              target="_blank"
              rel="noreferrer"
              className="social-btn github-btn"
            >
              <FaGithub />
              GitHub
            </a>

          </div>

          <a
            href="/DevPrasath_Resume.pdf"
            download
            className="resume-btn"
          >
            <FaFileDownload />
            Download Resume
          </a>

        </div>

        {/* RIGHT */}

        <div className="contact-form-card">

          <h3>Send a Message</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              required
            />

            <button
              type="submit"
              className="submit-btn"
            >
              Send Message
            </button>

          </form>

          {submitted && (
            <p className="success-msg">
              ✅ Message Sent Successfully
            </p>
          )}

        </div>

      </div>

    </section>
  );
}