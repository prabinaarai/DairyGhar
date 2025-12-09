export default function Services() {
  return (
    <section id="services" style={{ padding: "60px 6%", maxWidth: "1180px", margin: "0 auto" }}>
      <div className="center" style={{ maxWidth: 600, margin: "0 auto 30px" }}>
        <h2 style={{ marginBottom: 8 }}>Our Products</h2>
        <div style={{ color: "var(--accent)", fontSize: 20, lineHeight: 1, marginBottom: 12 }}>
          <span style={{ fontWeight: 700, display: "inline-block", transform: "rotate(180deg)" }}>🍃</span>
          <span style={{ fontSize: 10, verticalAlign: "top" }}>🌿</span>
        </div>
        <p className="muted">Consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dole magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.</p>
      </div>

      <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        <div className="service-card" style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 5px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
          <img src="https://via.placeholder.com/80x80/FFFFFF?text=🥛" alt="Milk" style={{ width: 80, height: 80, marginBottom: 15 }} />
          <h3 style={{ margin: "0 0 8px" }}>Milk</h3>
          <p className="muted" style={{ fontSize: 14, marginBottom: 15 }}>Dolor sit amet consectetur and the adipisicing elitd do eiusmod.</p>
          <a href="#" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Read More</a>
        </div>

        <div className="service-card" style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 5px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
          <img src="https://via.placeholder.com/80x80/FFFFFF?text=🧈" alt="Butter" style={{ width: 80, height: 80, marginBottom: 15 }} />
          <h3 style={{ margin: "0 0 8px" }}>Butter</h3>
          <p className="muted" style={{ fontSize: 14, marginBottom: 15 }}>Dolor sit amet consectetur and the adipisicing elitd do eiusmod.</p>
          <a href="#" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Read More</a>
        </div>

        <div className="service-card" style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 5px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
          <img src="https://via.placeholder.com/80x80/FFFFFF?text=☕" alt="Cream" style={{ width: 80, height: 80, marginBottom: 15 }} />
          <h3 style={{ margin: "0 0 8px" }}>Cream</h3>
          <p className="muted" style={{ fontSize: 14, marginBottom: 15 }}>Dolor sit amet consectetur and the adipisicing elitd do eiusmod.</p>
          <a href="#" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Read More</a>
        </div>

        <div className="service-card" style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 5px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
          <img src="https://via.placeholder.com/80x80/FFFFFF?text=🧀" alt="Cheese" style={{ width: 80, height: 80, marginBottom: 15 }} />
          <h3 style={{ margin: "0 0 8px" }}>Cheese</h3>
          <p className="muted" style={{ fontSize: 14, marginBottom: 15 }}>Dolor sit amet consectetur and the adipisicing elitd do eiusmod.</p>
          <a href="#" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>Read More</a>
        </div>
      </div>
    </section>
  );
}
