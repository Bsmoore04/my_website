const projects = [
  {
    title: "Personal Portfolio",
    description:
      "Responsive React site to showcase my background, projects, and skills.",
    tech: ["React", "Vite", "CSS"],
  },
  {
    title: "OpenPlay (In Progress)",
    description:
      "Web app that allows students to view campus sport facility availability in real time.",
    tech: ["Node.js", "React", "MongoDB"],
  },
  {
    title: "KeyStroke Authenticator",
    description:
      "Behavioral biometric authentication system leveraging keystroke dynamics to identify users based on typing patterns using machine learning model Scikit-learn.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    title: "Multithreaded Image Proceessing Pipeline",
    description:
      "A multithreaded image processing pipeline that resizes images in parallel, improving performance and efficiency.",
    tech: ["C", "Pthreads"],
  },
  {
    title: "8-bit Instruction CPU",
    description:
      "a custom 8-bit CPU with support for instruction execution, control flow, and arithmetic/logic operations, implemented in Logisim Circuit, and a simple assembly language to program it.",
    tech: ["Logisim", "Assembly Language"],
  }
];

function Projects() {
  return (
    <section id="projects" className="section">
      <p className="eyebrow">Projects</p>
      <h2>Recent work</h2>
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.title} className="card">
            <header>
              <h3>{project.title}</h3>
            </header>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.tech.map((tag) => (
                <span className="pill small" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
