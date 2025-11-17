import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="section hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I&apos;m Brendan</p>
          <h1>Computer Science student focused in Cybersecurity.</h1>
          <p className="lede">I&apos;m a junior at Loyola University Maryland.</p>
          <div className="hero-actions">
            <Link className="button primary" to="/projects">
              View projects
            </Link>
            <Link className="button ghost" to="/skills">
              See skills
            </Link>
          </div>
        </div>
        <div className="hero-portrait">
          <img
            src="/images/Senior Photo.jpg"
            alt="Brendan Moore senior photo"
            className="hero-photo"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
