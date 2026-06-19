import "../Styles/Hero.css";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            SOFTWARE ENGINEER • AI ENGINEER • DATA SCIENTIST
          </div>

          <h1 className="hero-title">
            Hi, I'm <span>Dev Prasath</span>
          </h1>

          <h2 className="hero-role">
            Building Intelligent Systems with AI & Software
          </h2>

          <p className="hero-description">
            Software Engineer with experience in Full-Stack Development,
            Machine Learning, NLP, Computer Vision and Cloud Applications.
            Passionate about building scalable software and AI-powered solutions
            that solve real-world problems.
          </p>

          <div className="hero-skills">
            <span>Python</span>
            <span>FastAPI</span>
            <span>Machine Learning</span>
            <span>AWS</span>
            <span>React</span>
            <span>PostgreSQL</span>
          </div>

          <div className="hero-buttons">

            <a href="#projects" className="btn-primary">
              View Projects
              <FaArrowRight />
            </a>

            <a
              href="https://drive.google.com/file/d/1Agx6mqNuREYsx0s-F7TSv9fJjSlz9QnQ/view?usp=drive_link"
              download
              className="btn-secondary"
            >
              <FaDownload />
              Resume
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://www.linkedin.com/in/dev-prasath-rp"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/dev-prasath"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}