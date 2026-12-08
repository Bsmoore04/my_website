const coursework = [
  "Cybersecurity", "Operating Systems", "Database Management", "Software Engineering",
  "Programming Languages", "Data Structures", "Algorithms", "Computer Engineering",
];

function About() {
  return (
    <section id="about" className="section">
      <p className="eyebrow">About Me</p>
      <h1>Background & experience</h1>
      <p className="lede">
        I’m studying Computer Science at Loyola University Maryland with a minor in
        Forensic Science. I build security labs to practice threat detection,
        vulnerability assessment, and network analysis, and I’m developing my cloud
        infrastructure skills through coursework.
      </p>

      <div className="card-grid">
        <article className="card">
          <h2>Education</h2>
          <h3>Loyola University Maryland</h3>
          <p>Baltimore, MD · B.S. Computer Science · Minor in Forensic Science</p>
          <p>Expected May 2027 · GPA: 3.3</p>
          <p>Study abroad: Newcastle University, Newcastle upon Tyne, England · Spring 2026</p>
        </article>
        <article className="card">
          <h2>Relevant coursework</h2>
          <ul className="tag-row coursework-list">
            {coursework.map((course) => <li className="pill small" key={course}>{course}</li>)}
          </ul>
        </article>
      </div>

      <h2 className="group-heading">Cybersecurity & cloud</h2>
      <div className="card-grid">
        <article className="card">
          <h3>Microsoft Azure</h3>
          <p className="detail">Cybersecurity coursework</p>
          <p>
            I configured virtual machines, virtual networks, and identity and access
            permissions to support cloud infrastructure and security labs.
          </p>
        </article>
        <article className="card">
          <h3>TryHackMe</h3>
          <p className="detail">Independent cyber labs</p>
          <p>
            I completed labs in Active Directory exploitation, privilege escalation,
            and network reconnaissance. I also analyzed traffic with Wireshark to
            identify anomalies and examine protocol behavior.
          </p>
        </article>
        <article className="card">
          <h3>Cybersecurity Club</h3>
          <p className="detail">Loyola University Maryland · September 2024–Present</p>
          <p>
            I collaborate on CTF and hackathon challenges involving cryptography,
            networking, and system exploitation.
          </p>
        </article>
      </div>

      <h2 className="group-heading">Professional experience</h2>
      <div className="card-grid">
        <article className="card">
          <h3>Tasting Room Associate</h3>
          <p className="detail">Black Ankle Vineyards · May 2024–Present · 15 hours/week</p>
          <ul className="experience-list">
            <li>Processed daily transactions averaging $5,000 using POS systems with consistent accuracy.</li>
            <li>Resolved customer issues and delivered personalized service in a high-volume tasting room.</li>
          </ul>
        </article>
        <article className="card">
          <h3>Senior Park Representative</h3>
          <p className="detail">Adventure Park USA · July 2023–August 2025 · 30 hours/week</p>
          <p>Previously Park Representative · July 2022–July 2023</p>
          <ul className="experience-list">
            <li>Trained and mentored new employees on attraction operations and safety procedures.</li>
            <li>Led operations across multiple attractions, enforced safety procedures, and resolved customer issues.</li>
          </ul>
        </article>
      </div>

      <h2 className="group-heading">Get in touch</h2>
      <div className="card-grid">
        <article className="card">
          <h3>Contact me</h3>
          <ul className="contact-list">
            <li>
              <span className="contact-label">Email</span>
              <a className="contact-link" href="mailto:BrendanSMoore04@gmail.com">BrendanSMoore04@gmail.com</a>
            </li>
            <li>
              <span className="contact-label">LinkedIn</span>
              <a className="contact-link" href="https://www.linkedin.com/in/brendansmoore" target="_blank" rel="noreferrer">
                linkedin.com/in/brendansmoore
              </a>
            </li>
          </ul>
        </article>
        <a className="card resume-card" href="/Brendan_Moore_Resume.pdf" target="_blank" rel="noopener noreferrer">
          <h3>My résumé</h3>
          <p>Education, technical skills, projects, and professional experience.</p>
          <span className="resume-cta">View résumé (PDF)</span>
        </a>
      </div>
    </section>
  );
}

export default About;
