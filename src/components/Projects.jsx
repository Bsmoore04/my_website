const projects = [
  {
    title: "Cloud Honeypot",
    description:
      "Deployed an Ubuntu honeypot on Microsoft Azure using T-Pot to expose vulnerable services and capture attack activity while maintaining secure administrative access.",
    highlights: [
      "Analyzed attack logs stored in Elasticsearch through Kibana.",
      "Used geographic visualizations to explore where attacks originated.",
    ],
    tech: ["Azure", "Ubuntu", "T-Pot", "Elasticsearch", "Kibana"],
  },
  {
    title: "Home SOC Lab & Threat Detection",
    description:
      "Built a virtualized security operations center using Splunk Enterprise to collect and analyze Linux authentication and network security logs.",
    highlights: [
      "Simulated SSH authentication attacks and network scans, then developed SPL queries and detection alerts to identify suspicious activity.",
      "Created security dashboards to visualize potential threats and investigated events using logs.",
    ],
    tech: ["Splunk Enterprise", "Suricata", "Linux", "VMware"],
  },
  {
    title: "Vulnerability Home Lab",
    description:
      "Maintain Kali Linux and Metasploitable virtual machines in VMware Workstation to practice security tools and techniques in a controlled lab environment.",
    highlights: [
      "Configured VM networking and enumerated ports and services with Nmap.",
      "Exploited vulnerabilities on Metasploitable using Metasploit Framework.",
    ],
    tech: ["Nmap", "Metasploit", "Kali Linux", "Metasploitable", "VMware Workstation"],
  },
  {
    title: "Keystroke Authenticator",
    description:
      "Built a keystroke-based biometric authentication system with a teammate using scikit-learn for a hackathon project.",
    highlights: [
      "Collected typing data with Pynput and engineered features using Pandas and NumPy.",
    ],
    tech: ["Python", "scikit-learn", "Pynput", "Pandas", "NumPy"],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <p className="eyebrow">Projects</p>
      <h1>Security labs & projects</h1>
      <p className="lede">Hands-on work in threat detection, vulnerability assessment, and biometric authentication.</p>
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.title} className="card project-entry">
            <h2>{project.title}</h2>
            <div>
              <p>{project.description}</p>
              <ul className="experience-list">
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="tag-row">
                {project.tech.map((tag) => <span className="pill small" key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
