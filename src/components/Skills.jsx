const skillGroups = [
  {
    title: "Security & Systems",
    items: ["Splunk Enterprise", "Suricata", "Wireshark", "Nmap", "Metasploit", "Linux", "Windows", "Windows Server", "Active Directory"],
  },
  {
    title: "Cloud & Tools",
    items: ["Microsoft Azure", "VMware Workstation", "Git", "GitHub"],
  },
  {
    title: "Programming & Scripting",
    items: ["Bash", "PowerShell", "Python", "C", "Java", "Assembly"],
  },
  {
    title: "Web & Databases",
    items: ["SQL", "MongoDB", "Node.js", "React", "HTML", "CSS"],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow">Skills</p>
      <h1>What I work with</h1>
      <div className="card-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="card">
            <h2>{group.title}</h2>
            <ul className="skill-grid">
              {group.items.map((item) => <li key={item} className="pill">{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
