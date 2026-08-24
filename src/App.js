import { useState, useEffect } from "react";
import "./App.css";
import pooja1 from "./assets/pooja1.jpg";
import pooja2 from "./assets/pooja2.jpg";
import tv1 from "./assets/tv1.jpg";
import kitchen1 from "./assets/kitchen1.jpg";
import ceiling1 from "./assets/ceiling1.jpg";

function App() {
  const [page, setPage] = useState("home");
  const [index, setIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const imgs = [pooja1, pooja2, tv1, kitchen1, ceiling1];

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % imgs.length), 3000);
    return () => clearInterval(t);
  }, []);

  const goTo = (p) => {
    setPage(p);
    setMenuOpen(false);
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2 onClick={() => goTo("home")}>MANJU INTERIORS</h2>

        <div className={`nav-links ${menuOpen? "open" : ""}`}>
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("about")}>About</button>
          <button onClick={() => goTo("services")}>Services</button>
          <button onClick={() => goTo("products")}>Products</button>
          <button onClick={() => goTo("contact")}>Contact</button>
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen? "✕" : "☰"}
        </div>
      </nav>

      <div className="main">
        {page === "home" && (
          <>
            <div className="hero">
              <img src={imgs[index]} alt="work" />
              <div className="hero-text">
                <h1>Premium Interiors for Your Dream Home</h1>
                <p>15+ Years | Chanda Nagar, Hyderabad</p>
              </div>
            </div>
            <div className="section">
              <h2>Welcome to Manju Interiors</h2>
              <p>We make your home beautiful with best quality works</p>
            </div>
          </>
        )}

        {page === "about" && (
          <div className="about-page">
            <div className="about-left"><img src={pooja1} alt="about" /></div>
            <div className="about-right">
              <h4>WELCOME TO</h4>
              <h1>Manju Interiors</h1>
              <p>15+ years experience in Chanda Nagar, Hyderabad. Best quality materials, on-time delivery.</p>
              <div className="about-stats">
                <div><h2>15+</h2><span>Years</span></div>
                <div><h2>500+</h2><span>Projects</span></div>
                <div><h2>100%</h2><span>Happy Clients</span></div>
              </div>
            </div>
          </div>
        )}

        {page === "services" && (
          <div className="section">
            <h2>What We Do</h2>
            <p>Premium interiors for every corner</p>
            <div className="cards">
              <div className="card"><h3>🛕 Pooja Units</h3><p>Custom wooden mandirs</p></div>
              <div className="card"><h3>📺 TV Units</h3><p>Modern TV cabinets</p></div>
              <div className="card"><h3>🍳 Kitchen</h3><p>Modular kitchens</p></div>
              <div className="card"><h3>✨ False Ceiling</h3><p>LED ceilings</p></div>
              <div className="card"><h3>🛏️ Wardrobes</h3><p>Sliding wardrobes</p></div>
              <div className="card"><h3>🛋️ Full Home</h3><p>Complete interiors</p></div>
            </div>
          </div>
        )}

        {page === "products" && (
          <div className="section">
            <h2>Our Works</h2>
            <div className="product-grid">
              <div className="p-item"><img src={pooja1} alt="Pooja Unit"/><span>Pooja 1</span></div>
              <div className="p-item"><img src={pooja2} alt="Pooja Unit2"/><span>Pooja 2</span></div>
              <div className="p-item"><img src={tv1} alt="TV Unit"/><span>TV Unit</span></div>
              <div className="p-item"><img src={kitchen1} alt="Kitchen Unit"/><span>Kitchen</span></div>
              <div className="p-item"><img src={ceiling1} alt="Ceiling Unit"/><span>Ceiling</span></div>
            </div>
          </div>
        )}

        {page === "contact" && (
          <div className="contact-page">
            <h1>Contact Us</h1>
            <div className="contact-box">
              <div><h3>📍 Address</h3><p>Chanda Nagar, Hyd - 500050</p></div>
              <div><h3>📞 Phone</h3><p>+91 8466806455</p><a className="wa-btn" href="https://wa.me/919999999999">WhatsApp</a></div>
              <div><h3>⏰ Hours</h3><p>9AM - 9PM</p></div>
            </div>
          </div>
        )}
      </div>

      <footer>© 2026 Manju Interiors</footer>
    </div>
  );
}
export default App;