import "../styles/Certifications.css";
import { CERTS, ACTIVITIES } from "../data/portfolioData";
import FadeIn from "./FadeIn";

export default function Certifications() {
  return (
    <section id="certifications" className="section-wrapper section-border-top" style={{ paddingTop: "1rem" }}>
      <FadeIn>
        <div className="section-label">Achievements</div>
        <h2 className="section-title">Certifications</h2>
        <div className="section-divider" />
      </FadeIn>

      {CERTS.map((cert, i) => (
        <FadeIn key={i} delay={i * 100}>
          <div
            className="cert__card"
            style={{ border: `1px solid ${cert.color}44` }}
          >
            <div
              className="cert__logo"
              style={{ background: cert.color + "22", color: cert.color }}
            >
              {cert.logo}
            </div>
            <div className="cert__info">
              <div className="cert__name">{cert.name}</div>
              <div className="cert__date">{cert.date}</div>
              <div className="cert__id">ID: {cert.id}</div>
            </div>
            <div
              className="cert__dot"
              style={{ background: cert.color, boxShadow: `0 0 10px ${cert.color}` }}
            />
          </div>
        </FadeIn>
      ))}

      {/* Activities */}
      <FadeIn delay={250}>
        <div className="card cert__activities">
          <div className="section-label">Activities &amp; Achievements</div>
          <div style={{ marginTop: "1rem" }}>
            {ACTIVITIES.map((activity, i) => (
              <div key={i} className="cert__activity-item">
                <div className="cert__activity-dot" />
                <span className="cert__activity-text">{activity}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
