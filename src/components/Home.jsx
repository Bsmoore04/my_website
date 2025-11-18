import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="section hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I&apos;m Brendan</p>
          <h1>Computer Science Student</h1>
          <p className="lede">at Loyola University Maryland</p>
          <div className="hero-actions">
            <Link className="button primary" to="/projects">
              View projects
            </Link>
            <Link className="button primary" to="/skills">
              See skills
            </Link>
          </div>
        </div>
        <div className="hero-portrait">
          <img
            src="src/assets/Senior Photo.jpg"
            alt="Brendan Moore Headshot"
            className="hero-photo"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
