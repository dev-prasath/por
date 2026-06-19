import "../Styles/Skills.css";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: "🧠",
    skills: [
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "TensorFlow",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      },
      {
        name: "PyTorch",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      },
      {
        name: "OpenCV",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
      },
      {
        name: "Scikit Learn",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
      },
    ],
    expertise: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "CNN",
    ],
  },

  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "HTML5",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
    ],
  },

  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "FastAPI",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Go",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      },
    ],
  },

  {
    title: "Data Science",
    icon: "📊",
    skills: [
      {
        name: "Pandas",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        name: "NumPy",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        name: "Power BI",
        logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
      },
    ],
  },

  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      {
        name: "MySQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MS SQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
      },
    ],
  },

  {
    title: "Developer Tools",
    icon: "🚀",
    skills: [
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        name: "VS Code",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "Jupyter",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
    ],
  },
];

const aiExpertise = [
  "Feature Engineering",
  "Model Evaluation",
  "Transfer Learning",
  "Data Analysis",
  "Neural Networks",
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <div className="skills-heading">
          <span>TECHNOLOGY STACK</span>

          <h2>Tools I Build With</h2>

          <p>
            AI Engineering, Data Science and Full Stack
            Development technologies powering my projects.
          </p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category) => (
            <div
              className="skill-card"
              key={category.title}
            >
              <div className="card-header">
                <span className="card-icon">
                  {category.icon}
                </span>

                <h3>{category.title}</h3>
              </div>

              <div className="skill-pills">

                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-pill"
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                    />

                    <span>{skill.name}</span>
                  </div>
                ))}

              </div>

              {category.expertise && (
                <div className="expertise-row">
                  {category.expertise.map((item) => (
                    <span
                      key={item}
                      className="expertise-tag"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="skill-card expertise-card">

            <div className="card-header">
              <span className="card-icon">⚡</span>

              <h3>AI Expertise</h3>
            </div>

            <div className="expertise-big">

              {aiExpertise.map((item) => (
                <span
                  key={item}
                  className="expertise-big-tag"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}