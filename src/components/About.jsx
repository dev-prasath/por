import "../Styles/About.css";
import profileImg from "../../public/me2.jpg";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* LEFT SIDE */}

        <div className="about-content">
          <span className="about-tag">ABOUT ME</span>

          <h2 className="about-title">
            Building Intelligent Solutions Through AI & Software Engineering
          </h2>

          <p className="about-description">
            I'm Dev Prasath RP, an aspiring AI Engineer and Software Developer
            passionate about creating impactful solutions using Artificial
            Intelligence, Data Science, and modern software technologies.
          </p>

          <p className="about-description">
            My journey combines strong academic foundations, industry
            experience, and hands-on project development across Machine
            Learning, Analytics, Computer Vision, and Full Stack Development.
          </p>
        </div>

        {/* RIGHT SIDE */}

        <div className="about-right">
          <div className="profile-card">
            <img
              src={profileImg}
              alt="Dev Prasath RP"
              className="about-photo"
            />

            <div className="profile-info">
              <h3>Dev Prasath RP</h3>

              <p>AI Engineer • Data Scientist • Software Developer</p>
            </div>
          </div>

          {/* TIMELINE */}

          <div className="timeline">
            <div className="timeline-card">
              <div className="timeline-icon">🎓</div>

              <div className="timeline-period">2019 - 2023</div>

              <h4>B.E ECE</h4>

              <p>Velalar College of Engineering and Technology</p>
            </div>

            <div className="timeline-card">
              <div className="timeline-icon">💼</div>

              <div className="timeline-period">Feb 2024 - Dec 2024</div>

              <h4>Software Engineer</h4>

              <p>Avasoft</p>
            </div>

            <div className="timeline-card">
              <div className="timeline-icon">🤖</div>

              <div className="timeline-period">Jan 2026 - June 2026</div>

              <h4>Data Science & AI Program</h4>

              <p>HCL GUVI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
