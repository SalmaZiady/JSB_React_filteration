import { TESTIMONIALS } from "../constants/data";
import "./Testimonials.css";

function Stars({ count }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star filled" : "star"}>★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="section-title-wrap">
        <span className="section-title-line"></span>
        <h2 className="section-title-text">Testymonials</h2>
        <span className="section-title-line"></span>
      </div>
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <div className="testimonial-card" key={t.id}>
            <div className="testimonial-header">
              <img src={t.img} alt={t.name} className="testimonial-avatar" />
              <p className="testimonial-name">{t.name}</p>
            </div>
            <p className="testimonial-text">{t.text}</p>
            <Stars count={t.stars} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
