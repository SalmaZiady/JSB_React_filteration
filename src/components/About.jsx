import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-left">
        <h2 className="about-title">About Us</h2>
        <p className="about-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text
          ever since the 1500s, when an
        </p>
        <div className="about-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop"
            alt="About us"
            className="about-img"
          />
          <div className="about-blob"></div>
        </div>
      </div>
      <div className="about-right">
        <h2 className="about-title">Where</h2>
        <p className="about-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book. It has survived not
          only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </p>
        <button className="btn-yellow">Help Me</button>
      </div>
    </section>
  );
}

export default About;
