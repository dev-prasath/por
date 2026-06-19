import "../Styles/Project.css";
import { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Intelligent Document Processing System",
    category: "FEATURED AI PROJECT",
    tech: [
      "OCR",
      "NLP",
      "NER",
      "Computer Vision",
      "FastAPI",
      "PostgreSQL",
      "AWS",
      "Python",
    ],
    image: "/idp.png",
    description:
      "Extracts structured information from invoices, resumes and business documents using OCR, NLP, Computer Vision and cloud deployment.",
    github: "https://github.com/dev-prasath/IDP-System-AI",
    demo: "https://idp-system-ai-b45sashbktdhksuqoaexpt.streamlit.app/",
  },

  {
    title: "SmartVision AI",
    category: "COMPUTER VISION",
    tech: [
      "YOLO",
      "OpenCV",
      "CNN",
      "VGG16",
      "ResNet50",
      "MobileNet",
      "EfficientNet",
      "PyTorch",
      "TensorFlow",
    ],
    image: "/smartVision.png",
    description:
      "Multi-class object recognition platform using Transfer Learning, CNN architectures and YOLO object detection.",
    github: "https://github.com/dev-prasath/SmartVisionAI",
    demo: "https://huggingface.co/spaces/Prasanth28/SmartVisionAI",
  },

  {
    title: "EMIPredict AI",
    category: "MACHINE LEARNING",
    tech: [
      "Machine Learning",
      "MLflow",
      "Feature Engineering",
      "Regression",
      "Classification",
      "Data Analytics",
      "Python",
      "Dashboarding",
    ],
    image: "/emipredict.png",
    description:
      "Financial risk assessment platform that predicts EMI eligibility and repayment capability using Machine Learning.",
    github: "https://github.com/dev-prasath/EMI-Predict-AI---Intelligent-Financial-Risk-Assessment-Platform",
    demo: "https://emi-predict-ai-risk-management.streamlit.app/",
  },

  {
    title: "PatrolIQ",
    category: "DATA SCIENCE",
    tech: [
      "Clustering",
      "MLflow",
      "Analytics",
      "K-Means",
      "PCA",
      "Visualization",
      "Python",
    ],
    image: "/patrol.png",
    description:
      "Urban crime analytics platform leveraging clustering and dimensionality reduction to identify crime hotspots.",
    github: "https://github.com/dev-prasath/PatrollQ",
    demo: "https://patrollq-gx79pzirwgtr9xpi8r6hyj.streamlit.app/",
  },

  {
    title: "Amazon India Analytics",
    category: "BUSINESS INTELLIGENCE",
    tech: [
      "Power BI",
      "SQL",
      "Pandas",
      "NumPy",
      "EDA",
      "Statistics",
      "Streamlit",
      "Data Cleaning",
    ],
    image: "/amazon.png",
    description:
      "Sales intelligence platform providing business insights through analytics dashboards and data visualization.",
    github: "https://github.com/dev-prasath/Amazon_Sales_Dashboard",
    demo: "#",
  },

  {
    title: "Cricbuzz LiveStats",
    category: "SPORTS ANALYTICS",
    tech: [
      "Python",
      "SQL",
      "REST API",
      "Streamlit",
      "Dashboarding",
      "Analytics",
    ],
    image: "/cricbuzz.png",
    description:
      "Real-time cricket analytics dashboard integrating Cricbuzz live data with SQL-powered insights.",
    github: "https://github.com/dev-prasath/Cricbuzz_livestats",
    demo: "#",
  },

  {
    title: "BookNGo",
    category: "FULL STACK APPLICATION",
    tech: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "REST APIs",
      "Authentication",
      "Vercel",
    ],
    image: "/bookngo.png",
    description:
      "Event booking platform with user and admin dashboards, authentication and scalable backend architecture.",
    github: "https://github.com/PrAsAnTh28402",
    demo: "https://bookngofrontend.vercel.app/",
  },
];

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const nextProject = () => {
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrent((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };

  const project = projects[current];

  return (
    <section id="projects" className="projects-section">

      <div className="projects-header">

        <span className="projects-tag">
          PROJECTS
        </span>

        <h2 className="projects-title">
          Featured Projects
        </h2>

        <p className="projects-subtitle">
          AI, Machine Learning, Data Science and Full Stack
          applications built to solve real-world problems.
        </p>

      </div>

      <div className="carousel-wrapper">

        <button
          className="nav-btn"
          onClick={prevProject}
        >
          <FaChevronLeft />
        </button>

        <div className="project-card">

          <div className="project-image-container">

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

          </div>

          <div className="project-content">

            <span className="project-category">
              {project.category}
            </span>

            <h3 className="project-title">
              {project.title}
            </h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">

              {project.tech.map((item, index) => (
                <span
                  key={index}
                  className="tech-pill"
                >
                  {item}
                </span>
              ))}

            </div>

            <div className="project-buttons">

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="project-btn demo-btn"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-btn github-btn"
              >
                <FaGithub />
                GitHub
              </a>

            </div>

            <div className="project-counter">
              Project {current + 1} of {projects.length}
            </div>

          </div>

        </div>

        <button
          className="nav-btn"
          onClick={nextProject}
        >
          <FaChevronRight />
        </button>

      </div>

      <div className="indicator-container">

        {projects.map((_, index) => (
          <span
            key={index}
            className={
              current === index
                ? "indicator active"
                : "indicator"
            }
          />
        ))}

      </div>

    </section>
  );
}