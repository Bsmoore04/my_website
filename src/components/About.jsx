function About() {
  return (
    <section id="about" className="section">
      <p className="eyebrow">About Me</p>
      <p className="lede">
        I’m a junior at Loyola University Maryland, majoring in Computer Science and minoring in
        Forensic Science. 
      </p>

      <div className="card-grid" style={{ marginTop: "1.5rem" }}>
        <article className="card">
          <h3>My CS Story</h3>
          <p>
            I first got into CS by taking my first AP course Computer Science Principles in high school. 
            I began learning to code in Python and Java, and I realized that I enjoyed programming. 
            I continued to take more CS courses in high school, and I decided to pursue a degree in Computer Science at college.
          </p>
        </article>
        <article className="card">
          <h3>Cybersecurity Club</h3>
          <p>
            I am a member of the Cybersecurity Club at Loyola, where I have had the opportunity to learn about various cybersecurity topics and participate in Capture The Flag (CTF) and Hackathon competitions.
          </p>
        </article>
        <article className="card">
          <h3>Currently Pursuing</h3>
          <p>
            I am currently pursuing an internship for the summer of 2026, and I am also looking for research opportunities in the field of cybersecurity.
          </p>
        </article>
        <article className="card">
          <h3>Outside of Tech</h3>
          <p>
            Outside of classes and coding, I am a big soccer fan, and I enjoy playing and watching the sport. 
            I play intramural soccer at Loyola, and I am a supporter of Real Madrid.
          </p>
        </article>
        <article className="card">
          <h3>Contact Me</h3>
          <ul className="contact-list">
            <li>
              <span className="contact-label">Email</span>
              <a className="contact-link" href="mailto:Brendansmoore04@gmail.com">
                Brendansmoore04@gmail.com
              </a>
            </li>
            <li>
              <span className="contact-label">LinkedIn</span>
              <a className="contact-link" href="https://www.linkedin.com/in/brendansmoore" target="_blank" rel="noreferrer">
                linkedin.com/in/brendansmoore
              </a>
            </li>
          </ul>
        </article>
        <a
          className="card resume-card"
          href="/Resume Winter 25.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>View Resume</h3>
        </a>
      </div>
    </section>
  );
}

export default About;
