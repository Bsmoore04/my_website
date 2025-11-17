import { Link } from "react-router-dom";

function About() {
  return (
    <section id="about" className="section hero">
      <p className="eyebrow">Hello, I&apos;m Brendan</p>
      <h1>Computer Science student building clean, useful software.</h1>
      <p className="lede">
        I&apos;m a junior at Loyola University Maryland focused on modern web development,
        backend fundamentals, and solving real-world problems through code.
      </p>
      <div className="hero-actions">
        <Link className="button primary" to="/projects">
          View projects
        </Link>
        <Link className="button ghost" to="/skills">
          See skills
        </Link>
      </div>
    </section>
  );
}

export default About;
