export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-left">
          <span className="eyebrow">FRESH & NATURAL</span>
          <h1 className="title">Farm fresh milk & dairy products delivered to your home</h1>
          <p className="lead">From pasture to your table — we take care of the entire process. Sustainably farmed, carefully processed, and packed with love.</p>
          <div className="hero-actions">
            <a href="#products" className="cta">Shop Products</a>
            <a href="#about" className="muted">Learn more →</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="circle">
            <img src="/dairy_ghar_logo.png" alt="Dairy Logo" />
          </div>
        </div>
      </div>

      <div className="wave-wrap" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
          <path d="M0,40 C220,140 440,0 720,40 C1000,80 1240,20 1440,60 L1440 120 L0 120 Z" fill="#f4fbef"></path>
        </svg>
      </div>
    </section>
  );
}
