import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop"
          alt="Trash hauling"
          className="hero-img"
        />
      </div>
      <div className="hero-content">
        <button className="btn-experts">Experts</button>
        <h1 className="hero-title">
          Lorem<br />
          <span className="hero-title-bold">Lorem lorem</span>
        </h1>
        <p className="hero-desc">
          Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum has been the industry's
          standard dummy text ever since the
        </p>
        <button className="btn-primary">Help Me</button>
      </div>
    </section>
  );
}

export default Hero;
