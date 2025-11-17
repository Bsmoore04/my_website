const skills = [
  "JavaScript (ES6+)",
  "React",
  "Python",
  "Java",
  "C++",
  "Git & GitHub",
  "REST APIs",
  "SQL",
  "HTML & CSS",
  "Problem Solving",
];

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow">Skills</p>
      <h2>What I work with</h2>
      <ul className="skill-grid">
        {skills.map((skill) => (
          <li key={skill} className="pill">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
