import "../styles/Navbar.css";
import { NAV_LINKS } from "../data/portfolioData";

export default function Navbar({ active, onNavClick }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo">S.Gayathri</div>
      <ul className="navbar__links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              className={`navbar__btn${active === link ? " navbar__btn--active" : ""}`}
              onClick={() => onNavClick(link)}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

