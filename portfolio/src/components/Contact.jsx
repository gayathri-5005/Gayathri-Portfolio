import "../styles/Contact.css";
import { CONTACT_ITEMS } from "../data/portfolioData";
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="section-wrapper section-border-top" style={{ paddingTop: "1rem" }}>
      <FadeIn>
        <div className="section-label">Reach Out</div>
        <h2 className="section-title">Contact</h2>
        <div className="section-divider" />
      </FadeIn>

      <div className="contact__list">
        {CONTACT_ITEMS.map((item, i) => (
          <FadeIn key={i} delay={i * 70}>
            <div className="contact__row">
              <div className="contact__icon">{item.icon}</div>
              <div>
                <div className="contact__label">{item.label}</div>
                {item.link ? (
                  <a href={item.link} className="contact__link">{item.value}</a>
                ) : (
                  <span className="contact__value">{item.value}</span>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
