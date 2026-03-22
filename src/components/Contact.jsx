import { useState } from "react";
import { sendContactForm } from "../services/contactService";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    const result = await sendContactForm(form);
    setStatus(result);
    if (result === "success") {
      setForm({ name: "", email: "", phone: "" });
    }
    setLoading(false);
  };

  return (
    <section className="contact" id="contact">
      <div className="section-title-wrap">
        <span className="section-title-line"></span>
        <h2 className="section-title-text">Contact Us</h2>
        <span className="section-title-line"></span>
      </div>
      <div className="contact-inner">
        <form className="contact-form" onSubmit={submit}>
          <input
            className="contact-input"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handle}
            required
          />
          <input
            className="contact-input"
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handle}
            required
          />
          <input
            className="contact-input"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handle}
            required
          />
          <button className="btn-send" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send"}
          </button>
          {status === "success" && (
            <p className="status-success">✅ Message sent successfully!</p>
          )}
          {status === "error" && (
            <p className="status-error">❌ Server error. Please try again.</p>
          )}
          {status === "network" && (
            <p className="status-error">❌ Cannot reach server. Check connection.</p>
          )}
        </form>
        <div className="contact-info">
          <div className="info-item">
            <span className="info-icon">✉️</span>
            <p className="info-value">upskilling.eg1@gmail.com</p>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <p className="info-value">+20 115 493 2137</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
