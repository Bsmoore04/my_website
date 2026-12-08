import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="section hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Computer science & cybersecurity</p>
          <h1>Brendan Moore</h1>
          <p className="lede">
            I’m a Computer Science student at Loyola University Maryland, focused on
            cybersecurity, cloud infrastructure, and hands-on security labs.
          </p>
          <p className="hero-detail">B.S. Computer Science · Forensic Science minor · Expected May 2027</p>
          <div className="job-search">
            <p>
              Seeking a full-time Cybersecurity Analyst or Cybersecurity Engineer
              role starting June 2027.
            </p>
            <a className="contact-link" href="mailto:BrendanSMoore04@gmail.com">Email me</a>
          </div>
          <div className="hero-actions">
            <Link className="button primary" to="/projects">
              View projects
            </Link>
            <a className="button ghost" href="/Brendan_Moore_Resume.pdf" target="_blank" rel="noopener noreferrer">
              View résumé
            </a>
          </div>
        </div>
        <div className="hero-portrait">
          <img
            src="/Senior Photo.jpg"
            alt="Brendan Moore Headshot"
            className="hero-photo"
            width="210"
            height="210"
          />
        </div>
      </div>
      <div className="home-note">
        <h2>What I’m working on</h2>
        <div>
          <p>
            Building a home SOC with Splunk and Suricata, practicing vulnerability
            assessment, and learning how to turn security logs into useful detections.
          </p>
          <Link to="/projects">Explore my labs and projects</Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
