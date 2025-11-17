const skillGroups = [
  {
    title: "Programming",
    items: [
      "Python",
      "C",
      "Java",
      "Bash",
      "HTML",
      "CSS",
      "JavaScript",
      "Assembly Language",
      "SQL",
    ],
  },
  {
    title: "Tools & Environments",
    items: [
      "Git",
      "GitHub",
      "MobaXTerm",
      "PowerShell",
      "JetBrains Suite (PyCharm, IntelliJ, CLion)",
      "VS Code",
    ],
  },
  {
    title: "Cybersecurity Tools",
    items: ["Wireshark", "Nmap", "Burp Suite", "Metasploit", "Splunk"],
  },
  {
    title: "Systems & OS",
    items: [
      "Windows (10, 11)",
      "Windows Server (Active Directory)",
      "Linux (Ubuntu, Kali)",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow">Skills</p>
      <h2>What I work with</h2>
      <div className="card-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="card">
            <h3>{group.title}</h3>
            <ul className="skill-grid">
              {group.items.map((item) => (
                <li key={item} className="pill">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
