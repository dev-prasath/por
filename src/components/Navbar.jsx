import "../Styles/Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}

        <div className="logo-container">
          <h2 className="logo">
            Dev Prasath
          </h2>

          <span className="logo-role">
            AI Engineer
          </span>
        </div>

        {/* Desktop Menu */}

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <button onClick={() => handleNavClick("about")}>
              About
            </button>
          </li>

          <li>
            <button onClick={() => handleNavClick("skills")}>
              Skills
            </button>
          </li>

          <li>
            <button onClick={() => handleNavClick("projects")}>
              Projects
            </button>
          </li>

          <li>
            <button onClick={() => handleNavClick("contact")}>
              Contact
            </button>
          </li>

          <li>
            <a
              href="https://drive.google.com/file/d/1Agx6mqNuREYsx0s-F7TSv9fJjSlz9QnQ/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="resume-btn"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile Menu */}

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </header>
  );
};

export default Navbar;