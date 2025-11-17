const projects = [
  {
    title: "Personal Portfolio",
    description:
      "Responsive React site to showcase my background, projects, and skills.",
    tech: ["React", "Vite", "CSS"],
  },
  {
    title: "Campus Event Finder",
    description:
      "Web app that aggregates campus events with filters and calendar integration.",
    tech: ["JavaScript", "Express", "MongoDB", "REST"],
  },
  {
    title: "Algorithm Practice Suite",
    description:
      "Collection of data structure and algorithm exercises with test harnesses.",
    tech: ["Python", "PyTest"],
  },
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
