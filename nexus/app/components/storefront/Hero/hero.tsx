import "./hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-main">
        <div className="hero-content">
          <span className="hero-label">NEXUS COLLECTION</span>

          <h1>
            Upgrade
            <br />
            Your Setup.
          </h1>

          <p>
            Discover the latest technology,
            hardware, and gear built for
            your next level.
          </p>

          <button className="hero-button">
            Shop Now
          </button>
        </div>

        <div className="hero-main-visual">
          Featured Product
        </div>
      </div>

      <div className="hero-side">
        <div className="hero-promo hero-promo-top">
          <div className="hero-promo-content">
            <span>FEATURED</span>
            <h2>Latest Gear</h2>
            <p>Explore new arrivals</p>
          </div>
        </div>

        <div className="hero-promo hero-promo-bottom">
          <div className="hero-promo-content">
            <span>COLLECTION</span>
            <h2>Build Your Setup</h2>
            <p>Find your perfect hardware</p>
          </div>
        </div>
      </div>
    </section>
  );
}