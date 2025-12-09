export default function Newsletter() {
  return (
    <section className="cta-block" style={{ marginTop: 18 }}>
      <div style={{ flex: 1 }}>
        <strong>Get weekly recipes & offers</strong>
        <div className="muted" style={{ fontSize: 13 }}>Join our mailing list and get 10% off your first order.</div>
      </div>
      <input type="email" placeholder="Your email address" aria-label="Email address" />
      <button>Subscribe</button>
    </section>
  );
}
