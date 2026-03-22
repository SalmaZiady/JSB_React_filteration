import { SERVICES } from "../constants/data";
import "./Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="section-title-wrap">
        <span className="section-title-line"></span>
        <h2 className="section-title-text">Services</h2>
        <span className="section-title-line"></span>
      </div>
      <div className="services-grid">
        {SERVICES.map((s) => (
          <div className="service-card" key={s.id}>
            <img src={s.img} alt={s.title} className="service-img" />
            <div className="service-body">
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="btn-primary mt-3">Help Me</button>
    </section>
  );
}

export default Services;
