
const Hero = () => {
  return (
    <section className="hero">

      {/* Premium Laboratory Background */}
      <img
        src="https://images.unsplash.com/photo-1748404493910-2bda45c03086?auto=format&fit=crop&fm=jpg&q=85&w=2400"
        alt="Modern scientific laboratory with research equipment"
        className="hero-image"
      />

      {/* Dark Blue Overlay */}
      <div className="hero-overlay"></div>

      {/* Hero Content */}
      <div className="container hero-content-wrap">
        <div className="hero-content">

          <p className="hero-eyebrow">
            QUALITY • INNOVATION • RELIABILITY
          </p>

          <h1 className="hero-title">
            Advanced Chemical
            <span>
              Solutions
            </span>
            For A Better Future
          </h1>

          <p className="hero-description">
            Your trusted partner for premium laboratory reagents,
            industrial chemicals, and quality scientific solutions.
          </p>

          <div className="hero-actions">
            <a
              href="#products"
              className="hero-button hero-button-primary"
            >
              Explore Products →
            </a>

            <a
              href="#contact"
              className="hero-button hero-button-secondary"
            >
              Contact Us
            </a>
          </div>

          <div className="hero-highlights">
            <div>
              <h3>Quality</h3>
              <p>Products</p>
            </div>

            <div>
              <h3>Reliable</h3>
              <p>Supply</p>
            </div>

            <div>
              <h3>Professional</h3>
              <p>Solutions</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
