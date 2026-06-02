import "../styles/Skills.css";
import { SKILLS } from "../data/portfolioData";
import FadeIn from "./FadeIn";

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper section-border-top">
      <FadeIn>
        <div className="section-label">Capabilities</div>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <div className="section-divider" />
      </FadeIn>

      <div className="skills__grid">
        {Object.entries(SKILLS).map(([category, items], i) => (
          <FadeIn key={category} delay={i * 80}>
            <div className="card">
              <div className="skills__category-label">{category}</div>
              <div>
                {items.map((skill) => (
                  <span key={skill} className="skills__pill">{skill}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
