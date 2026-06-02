import "../styles/Education.css";
import { EDUCATION } from "../data/portfolioData";
import FadeIn from "./FadeIn";

export default function Education() {
  return (
    <section className="section-wrapper">
      <FadeIn>
        <div className="section-label">Background</div>
        <h2 className="section-title">Education</h2>
        <div className="section-divider" />
      </FadeIn>

      {EDUCATION.map((item, i) => (
        <FadeIn key={i} delay={i * 80}>
          <div className="edu__card">
            <div className="edu__dot" />
            <div className="edu__body">
              <div className="edu__row">
                <div>
                  <div className="edu__degree">{item.degree}</div>
                  <div className="edu__school">{item.school}</div>
                </div>
                <div className="edu__meta">
                  <div className="edu__score">{item.score}</div>
                  <div className="edu__year">{item.year}</div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </section>
  );
}
