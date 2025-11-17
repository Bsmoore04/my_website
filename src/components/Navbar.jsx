import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="nav-brand">
        Brendan McMahon
      </Link>
      <nav>
        <ul>
          <li>
            <NavLink to="/" end>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects">Projects</NavLink>
          </li>
          <li>
            <NavLink to="/skills">Skills</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
