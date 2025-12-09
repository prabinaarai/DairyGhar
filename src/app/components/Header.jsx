"use client";

import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="topbar">
        <div className="brand">
          <img src="/dairy_ghar_logo.png" alt="Dairy Ghar Logo" />
          <div>
            <h2>Dairy Ghar</h2>
            <div className="muted" style={{ fontSize: "12px" }}>
              Quality milk & dairy products
            </div>
          </div>
        </div>

        <nav
          className="main-nav"
          style={open ? { display: "flex", position: "absolute", right: "6%", top: "70px", background: "white", padding: "12px 18px", borderRadius: "10px" } : {}}
          aria-label="Main Navigation"
        >
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>

          <form className="search-container" role="search" onSubmit={(e)=>e.preventDefault()}>
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input type="search" className="search-input" placeholder="Search..." aria-label="Search dairy products" />
          </form>
        </nav>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <a href="#" className="cta">Order Now</a>

          <button
            className="menu-toggle"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
