function About() {
  return (
    <section id="about" className="section">
      <p className="eyebrow">About Me</p>
      <h3>I am a junior at Loyola University Maryland, majoring in Computer Science and minoring in Forensic Science</h3>
      <p className="lede">
        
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
          <h3>Current Interests</h3>
          <p>
            I am currently interested in pursuing a career in cybersecurity, and I have been learning about it through taking online courses such as TryHackMe and CISCO Networking Academy.
          </p>
        </article>
        <article className="card">
          <h3>Outside of Tech</h3>
          <p>
            Outside of classes and coding, I am a big soccer fan, and I enjoy playing and watching the sport. 
            I play intramural soccer at Loyola, and I am a supporter of Real Madrid.
          </p>
        </article>
      </div>
    </section>
  );
}

export default About;
