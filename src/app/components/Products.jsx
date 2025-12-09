export default function Products() {
  return (
    <section id="products" className="products">
      <h2 style={{ margin: "6px 6% 18px" }}>Popular Products</h2>
      <div className="prod-grid">
        <article className="prod">
          <img src="https://images.unsplash.com/photo-1603354350469-1c5b30a6d7b4?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="Fresh Milk" />
          <div className="prod-body">
            <h4>Fresh Cow Milk</h4>
            <p className="muted">500 ml — pasteurized</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <div className="price">Rs. 120</div>
              <a href="#" className="cta" style={{ padding: "8px 12px", borderRadius: 8 }}>Buy</a>
            </div>
          </div>
        </article>

        <article className="prod">
          <img src="https://images.unsplash.com/photo-1541542684-7c5a4f3e9b4b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="Paneer" />
          <div className="prod-body">
            <h4>Homemade Paneer</h4>
            <p className="muted">200 g — soft and fresh</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <div className="price">Rs. 220</div>
              <a href="#" className="cta" style={{ padding: "8px 12px", borderRadius: 8 }}>Buy</a>
            </div>
          </div>
        </article>

        <article className="prod">
          <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="Yogurt" />
          <div className="prod-body">
            <h4>Natural Yogurt</h4>
            <p className="muted">400 g — creamy & probiotic</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <div className="price">Rs. 160</div>
              <a href="#" className="cta" style={{ padding: "8px 12px", borderRadius: 8 }}>Buy</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
