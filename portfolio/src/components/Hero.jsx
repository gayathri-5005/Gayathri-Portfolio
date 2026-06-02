import "../styles/Hero.css";
import { useTypewriter } from "../hooks/useAnimations";
import { STATS } from "../data/portfolioData";

const ROLES = ["AI & Data Science Engineer", "Cloud Practitioner", "ML Enthusiast"];

export default function Hero({ onScrollTo }) {
  const typedText = useTypewriter(ROLES);

  return (
    <section id="about" className="hero">
      <div className="hero__glow" />

      <div className="hero__avatar">G</div>

      <h1 className="hero__name">Sirigineedi Gayathri</h1>

      <div className="hero__role">
        {typedText}
        <span className="hero__cursor" />
      </div>

      <p className="hero__sub">
        B.Tech in AI &amp; Data Science · West Godavari, Andhra Pradesh
        <br />
        CGPA 8.6 · AWS Certified · Google Cloud AI Certified
      </p>

      {/* <div className="hero__btns">
        <button className="hero__btn-primary" onClick={() => onScrollTo("Projects")}>
          View Projects
        </button>
        <button className="hero__btn-outline" onClick={() => onScrollTo("Contact")}>
          Get In Touch
        </button>
      </div> */}
      <div className="hero__btns">
      <button
        className="hero__btn-primary"
        onClick={() => onScrollTo("Projects")}
       >
         View Projects
      </button>

  <button
       className="hero__btn-outline"
    onClick={() => onScrollTo("Contact")}
  >
    Get In Touch
  </button>

  <a
    href="/Gayathri_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="hero__btn-outline"
  >
    View Resume
  </a>
  <a
  href="/Gayathri_Resume.pdf"
  download
  className="hero__btn-outline"
>
  Download Resume
</a>
</div>

      <div className="hero__stats">
        {STATS.map(([value, label]) => (
          <div key={label} className="hero__stat-chip">
            <div className="hero__stat-value">{value}</div>
            <div className="hero__stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
