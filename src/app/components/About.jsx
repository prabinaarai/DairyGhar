export default function About() {
  return (
    <section id="about" style={{ maxWidth: 1180, margin: "40px auto", padding: "0 6% 80px" }}>
      <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 260 }}>
          <h3>About Dairy Ghar</h3>
          <p className="muted">We are a family-owned dairy farm focused on delivering fresh and healthy dairy products. Our mission is to promote sustainable farming and provide nutritious produce to local communities.</p>
        </div>
        <div style={{ width: 320, height: 220, background: "linear-gradient(180deg,#fff,#f8fff7)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/dairy_ghar_logo.png" alt="logo small" style={{ maxWidth: "70%", height: "auto" }} />
        </div>
      </div>
    </section>
  );
}
