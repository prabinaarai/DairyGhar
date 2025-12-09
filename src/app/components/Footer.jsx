export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>Dairy Ghar</h3>
          <p>Fresh and organic dairy products delivered from local farms to your home.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#">🔵</a>
            <a href="#">🟣</a>
            <a href="#">🔴</a>
            <a href="#">🟡</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">© {year} Dairy Ghar. All rights reserved.</div>
    </footer>
  );
}
