import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: 1,
    name: "Pink Sandstone Tiles",
    category: "Tiles",
    origin: "Bharatpur, Rajasthan",
    sizes: ["12×12 inch", "18×18 inch", "24×24 inch", "Custom"],
    uses: "Flooring, Wall Cladding, Paving",
    description: "Renowned Bharatpur pink sandstone — warm blush hues with natural grain texture. Highly durable, weather-resistant, ideal for both interiors and exteriors.",
    color: "#c9826b",
  },
  {
    id: 2,
    name: "Red Dholpur Stone Tiles",
    category: "Tiles",
    origin: "Dholpur, Rajasthan",
    sizes: ["12×12 inch", "18×18 inch", "24×24 inch", "Custom"],
    uses: "Heritage Architecture, Flooring, Facades",
    description: "Iconic Dholpur red stone — deep terracotta tones with characteristic texture. Widely used in temples, forts, and government buildings across India.",
    color: "#a03020",
  },
  {
    id: 3,
    name: "Stone Blocks",
    category: "Blocks",
    origin: "Bansi Paharpur",
    sizes: ["Standard 9×4×3 ft", "Custom dimensions"],
    uses: "Construction, Boundary Walls, Foundations",
    description: "Rough and dressed stone blocks directly quarried from Bansi Paharpur. Exceptional load-bearing capacity with natural stone aesthetics.",
    color: "#8b7355",
  },
  {
    id: 4,
    name: "Stone Pillars",
    category: "Pillars",
    origin: "Bansi Paharpur",
    sizes: ["4 ft", "6 ft", "8 ft", "10 ft", "Custom"],
    uses: "Temples, Bungalows, Gardens, Gateways",
    description: "Hand-crafted stone pillars in round and square profiles. Available in plain or carved finishes — a centrepiece for any architectural project.",
    color: "#b8956a",
  },
  {
    id: 5,
    name: "Stone Artifacts",
    category: "Artifacts",
    origin: "Bansi Paharpur",
    sizes: ["Various"],
    uses: "Décor, Gifting, Landscaping, Museums",
    description: "Artisan-crafted stone artifacts — sculptures, urns, fountains, and decorative pieces. Each piece carries the soul of Rajasthani craftsmanship.",
    color: "#c4956a",
  },
  {
    id: 6,
    name: "Cobblestone & Kota",
    category: "Tiles",
    origin: "Rajasthan",
    sizes: ["Random / Cut-to-size"],
    uses: "Pathways, Courtyards, Roads",
    description: "Natural cobblestone and Kota blue stone for driveways and outdoor pathways. Highly slip-resistant with rustic visual appeal.",
    color: "#607060",
  },
];

const categories = ["All", "Tiles", "Blocks", "Pillars", "Artifacts"];

export default function ParmarStonesWebsite() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#faf7f2", color: "#1a1208", margin: 0, padding: 0 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f0ebe2; }
        ::-webkit-scrollbar-thumb { background: #9c6b3c; border-radius: 3px; }

        .nav-link { cursor: pointer; color: #faf7f2; font-family: 'Cormorant Garamond', serif; font-size: 1rem; letter-spacing: 0.12em; text-transform: uppercase; transition: color 0.2s; border: none; background: none; padding: 0; }
        .nav-link:hover { color: #e8c98a; }
        .nav-link-dark { color: #3a2810 !important; }
        .nav-link-dark:hover { color: #9c6b3c !important; }

        .hero-text { animation: fadeUp 1.1s ease both; }
        .hero-sub { animation: fadeUp 1.1s 0.25s ease both; }
        .hero-cta { animation: fadeUp 1.1s 0.45s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }

        .product-card { cursor: pointer; transition: transform 0.3s, box-shadow 0.3s; border-radius: 4px; overflow: hidden; }
        .product-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(60,30,10,0.18); }
        .cat-btn { cursor: pointer; border: 1px solid #9c6b3c; background: none; font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 8px 20px; transition: all 0.25s; border-radius: 2px; }
        .cat-btn.active { background: #9c6b3c; color: #faf7f2; }
        .cat-btn:hover { background: #9c6b3c22; }

        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); backdrop-filter: blur(4px); z-index: 999; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.2s; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal-box { background: #faf7f2; max-width: 540px; width: 92%; padding: 40px 36px; border-radius: 6px; position: relative; animation: modalIn 0.3s ease; }
        @keyframes modalIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }

        .contact-input { width: 100%; border: 1px solid #c9b89a; background: #fff; padding: 12px 16px; font-family: 'Cormorant Garamond', serif; font-size: 1rem; border-radius: 3px; outline: none; transition: border 0.2s; }
        .contact-input:focus { border-color: #9c6b3c; }

        .stone-pattern { position: absolute; inset: 0; opacity: 0.07; background-image: repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.3) 40px, rgba(255,255,255,0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.3) 40px, rgba(255,255,255,0.3) 41px); }
        
        .section-divider { display: flex; align-items: center; gap: 16px; margin: 0 auto 48px; max-width: 200px; }
        .divider-line { flex: 1; height: 1px; background: #c9b89a; }
        .divider-diamond { width: 8px; height: 8px; background: #9c6b3c; transform: rotate(45deg); flex-shrink: 0; }

        @media (max-width: 768px) {
          .hero-title { font-size: clamp(2rem, 8vw, 4rem) !important; }
          .products-grid { grid-template-columns: 1fr 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .nav-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
        @media (max-width: 500px) {
          .products-grid { grid-template-columns: 1fr !important; }
        }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
        .hamburger span { display: block; width: 24px; height: 2px; background: #faf7f2; transition: 0.3s; }
        .mobile-menu { position: fixed; top: 0; right: 0; width: 260px; height: 100vh; background: #1a1208; z-index: 9999; padding: 80px 32px 40px; display: flex; flex-direction: column; gap: 24px; transform: translateX(100%); transition: transform 0.35s ease; }
        .mobile-menu.open { transform: translateX(0); }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
        background: scrolled ? "rgba(26,18,8,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        transition: "all 0.4s",
        padding: "0 32px",
        height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: scrolled ? "1px solid rgba(156,107,60,0.3)" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #c4956a, #9c6b3c)", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>P</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "#faf7f2", lineHeight: 1.1 }}>Parmar Stones</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.65rem", color: "#c4956a", letterSpacing: "0.18em", textTransform: "uppercase" }}>&amp; Sons</div>
          </div>
        </div>
        <div className="nav-desktop" style={{ display: "flex", gap: 32 }}>
          {["about", "products", "why-us", "contact"].map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}>{s.replace("-", " ")}</button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", color: "#faf7f2", fontSize: "1.6rem", cursor: "pointer" }}>✕</button>
        {["about", "products", "why-us", "contact"].map(s => (
          <button key={s} className="nav-link" style={{ fontSize: "1.2rem" }} onClick={() => scrollTo(s)}>{s.replace("-", " ")}</button>
        ))}
      </div>

      {/* HERO */}
      <section id="hero" ref={heroRef} style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #2a1a08 0%, #4a2e12 40%, #6b3a18 70%, #3a2010 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
        padding: "100px 24px 60px",
      }}>
        <div className="stone-pattern" />
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: "10%", right: "8%", width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(196,149,106,0.2)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "15%", right: "12%", width: 200, height: 200, borderRadius: "50%", border: "1px solid rgba(196,149,106,0.15)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "5%", width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(196,149,106,0.1)", pointerEvents: "none" }} />

        {/* Stone texture blocks */}
        <div style={{ position: "absolute", right: "6%", top: "25%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, opacity: 0.35, pointerEvents: "none" }}>
          {["#c9826b","#a03020","#8b7355","#b8956a"].map((c,i) => (
            <div key={i} style={{ width: 60, height: 60, background: c, borderRadius: 3 }} />
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: 800, position: "relative" }}>
          <div className="hero-text" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#c4956a", marginBottom: 20 }}>
            Est. Bansi Paharpur · Rajasthan
          </div>
          <h1 className="hero-text hero-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem,7vw,5.5rem)", fontWeight: 900, color: "#faf7f2", lineHeight: 1.1, marginBottom: 16 }}>
            Parmar Stones<br />
            <span style={{ color: "#c4956a", fontStyle: "italic" }}>&amp; Sons</span>
          </h1>
          <p className="hero-sub" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.1rem,2.5vw,1.4rem)", color: "#d4b896", lineHeight: 1.7, marginBottom: 40, fontStyle: "italic" }}>
            Suppliers of Premium Pink &amp; Red Sandstone<br />
            Bharatpur · Dholpur · Pan India
          </p>
          <div className="hero-cta" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("products")} style={{
              background: "linear-gradient(135deg, #c4956a, #9c6b3c)", color: "#fff",
              border: "none", padding: "14px 36px", fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem", letterSpacing: "0.12em", textTransform: "uppercase",
              cursor: "pointer", borderRadius: 3, transition: "opacity 0.2s"
            }}>
              Explore Products
            </button>
            <button onClick={() => scrollTo("contact")} style={{
              background: "transparent", color: "#faf7f2",
              border: "1px solid rgba(196,149,106,0.6)", padding: "14px 36px",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem",
              letterSpacing: "0.12em", textTransform: "uppercase",
              cursor: "pointer", borderRadius: 3, transition: "all 0.2s"
            }}>
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{ background: "#9c6b3c", padding: "28px 32px" }}>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", maxWidth: 900, margin: "0 auto", textAlign: "center", gap: 24 }}>
          {[
            { val: "20+", label: "Years Experience" },
            { val: "50+", label: "Stone Varieties" },
            { val: "PAN India", label: "Supply Network" },
            { val: "100%", label: "Natural Stone" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#faf7f2" }}>{s.val}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.75)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#9c6b3c", marginBottom: 12 }}>Our Story</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#1a1208" }}>About Parmar Stones</h2>
          <div className="section-divider" style={{ marginTop: 24 }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </div>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", lineHeight: 1.9, color: "#3a2810", marginBottom: 24 }}>
              Based in the stone-rich heartland of <strong>Bansi Paharpur, Bayana, Bharatpur</strong>, Parmar Stones &amp; Sons has been a trusted name in natural stone supply for decades. We quarry, process, and supply an extensive range of stones including tiles, blocks, pillars, artifacts, and custom-cut pieces.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", lineHeight: 1.9, color: "#3a2810", marginBottom: 32 }}>
              Our most celebrated offerings are the <strong>famous Bharatpur Pink Sandstone</strong> and <strong>Dholpur Red Stone</strong> — materials that have adorned temples, heritage buildings, and modern residences across India. Under the leadership of <strong>Manish Parmar</strong>, we uphold the tradition of quality and craftsmanship that Rajasthan is renowned for.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["Pink Sandstone", "Red Dholpur Stone", "Stone Pillars", "Custom Artifacts"].map(tag => (
                <span key={tag} style={{ background: "#f2e8d8", color: "#9c6b3c", padding: "6px 16px", borderRadius: 2, fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem", letterSpacing: "0.08em" }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { bg: "linear-gradient(135deg, #c9826b, #a05040)", title: "Pink Sandstone", sub: "Bharatpur" },
              { bg: "linear-gradient(135deg, #a03020, #7a2015)", title: "Red Stone", sub: "Dholpur" },
              { bg: "linear-gradient(135deg, #8b7355, #6b5538)", title: "Stone Blocks", sub: "Construction" },
              { bg: "linear-gradient(135deg, #c4956a, #9c6b3c)", title: "Artifacts", sub: "Handcrafted" },
            ].map((item, i) => (
              <div key={i} style={{ background: item.bg, borderRadius: 6, padding: "32px 20px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700, color: "#faf7f2" }}>{item.title}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" style={{ background: "#f2e8d8", padding: "100px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#9c6b3c", marginBottom: 12 }}>What We Offer</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#1a1208" }}>Our Products</h2>
            <div className="section-divider" style={{ marginTop: 24 }}>
              <div className="divider-line" />
              <div className="divider-diamond" />
              <div className="divider-line" />
            </div>
          </div>
          {/* Category filter */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
            {categories.map(c => (
              <button key={c} className={`cat-btn ${activeCategory === c ? "active" : ""}`} onClick={() => setActiveCategory(c)} style={{ color: activeCategory === c ? "#faf7f2" : "#9c6b3c" }}>{c}</button>
            ))}
          </div>
          <div className="products-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {filtered.map(p => (
              <div key={p.id} className="product-card" onClick={() => setSelectedProduct(p)} style={{ background: "#faf7f2", boxShadow: "0 4px 20px rgba(60,30,10,0.1)" }}>
                <div style={{ height: 160, background: `linear-gradient(135deg, ${p.color}, ${p.color}99)`, position: "relative", overflow: "hidden" }}>
                  <div className="stone-pattern" style={{ opacity: 0.15 }} />
                  <div style={{ position: "absolute", bottom: 16, left: 20 }}>
                    <span style={{ background: "rgba(0,0,0,0.35)", color: "#faf7f2", padding: "4px 12px", borderRadius: 2, fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{p.category}</span>
                  </div>
                </div>
                <div style={{ padding: "20px 22px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "#1a1208", marginBottom: 8 }}>{p.name}</h3>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", color: "#6b4c2a", lineHeight: 1.6, marginBottom: 12 }}>{p.description.slice(0, 90)}…</p>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem", color: "#9c6b3c", letterSpacing: "0.08em" }}>📍 {p.origin}</div>
                  <div style={{ marginTop: 14, color: "#9c6b3c", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6 }}>
                    View Details <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#9c6b3c", marginBottom: 12 }}>The Parmar Advantage</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#1a1208" }}>Why Choose Us</h2>
          <div className="section-divider" style={{ marginTop: 24 }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28 }}>
          {[
            { icon: "⛏️", title: "Direct from Quarry", text: "We own and operate our quarries in Bansi Paharpur, ensuring you get the best quality at the fairest prices — no middlemen." },
            { icon: "🎨", title: "Vast Stone Variety", text: "Pink Sandstone, Red Dholpur, Kota Blue, Cobblestone, and custom cuts — one-stop source for all natural stone needs." },
            { icon: "✂️", title: "Custom Sizing", text: "Our processing unit handles custom cuts, finishes, and sizes to precisely match your architectural or design specifications." },
            { icon: "🚛", title: "Pan India Delivery", text: "Reliable logistics network ensures timely delivery of bulk stone orders across India, from small projects to large contracts." },
          ].map((item, i) => (
            <div key={i} style={{ background: "#faf7f2", border: "1px solid #e8d8c0", borderRadius: 6, padding: "36px 28px", boxShadow: "0 2px 12px rgba(60,30,10,0.06)" }}>
              <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>{item.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700, color: "#1a1208", marginBottom: 12 }}>{item.title}</h3>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", color: "#6b4c2a", lineHeight: 1.7 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "#1a1208", padding: "100px 32px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#c4956a", marginBottom: 12 }}>Get In Touch</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#faf7f2" }}>Contact Us</h2>
            <div className="section-divider" style={{ marginTop: 24 }}>
              <div className="divider-line" style={{ background: "rgba(200,160,100,0.3)" }} />
              <div className="divider-diamond" style={{ background: "#c4956a" }} />
              <div className="divider-line" style={{ background: "rgba(200,160,100,0.3)" }} />
            </div>
          </div>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
            {/* Contact Info */}
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#faf7f2", marginBottom: 28 }}>Business Details</h3>
              {[
                { icon: "👤", label: "Owner", val: "Manish Parmar" },
                { icon: "📞", label: "Contact", val: "9521712709", href: "tel:9521712709" },
                { icon: "📍", label: "Address", val: "Bansi Paharpur, Bayana, Bharatpur, Rajasthan" },
                { icon: "🏭", label: "Speciality", val: "Pink Sandstone & Red Dholpur Stone" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, background: "rgba(196,149,106,0.15)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#9c6b3c", marginBottom: 4 }}>{item.label}</div>
                    {item.href
                      ? <a href={item.href} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "#d4b896", textDecoration: "none" }}>{item.val}</a>
                      : <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "#d4b896" }}>{item.val}</div>
                    }
                  </div>
                </div>
              ))}
              <a href="tel:9521712709" style={{
                display: "inline-block", marginTop: 8,
                background: "linear-gradient(135deg, #c4956a, #9c6b3c)", color: "#fff",
                textDecoration: "none", padding: "14px 32px",
                fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem",
                letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 3
              }}>📞 Call Now</a>
            </div>
            {/* Enquiry Form */}
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#faf7f2", marginBottom: 28 }}>Send an Enquiry</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <input className="contact-input" placeholder="Your Name" />
                <input className="contact-input" placeholder="Phone / WhatsApp Number" />
                <input className="contact-input" placeholder="Email (optional)" />
                <select className="contact-input" style={{ cursor: "pointer" }}>
                  <option value="">Select Product Interest</option>
                  {products.map(p => <option key={p.id}>{p.name}</option>)}
                  <option>Multiple Products / Custom Order</option>
                </select>
                <textarea className="contact-input" rows={4} placeholder="Describe your requirement (quantity, size, purpose…)" style={{ resize: "vertical" }} />
                <button style={{
                  background: "linear-gradient(135deg, #c4956a, #9c6b3c)", color: "#fff",
                  border: "none", padding: "14px 32px", cursor: "pointer",
                  fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem",
                  letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 3,
                  alignSelf: "flex-start", transition: "opacity 0.2s"
                }} onClick={() => alert("Thank you! We will contact you shortly.\nCall us directly: 9521712709")}>
                  Submit Enquiry →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0d0804", padding: "32px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "#c4956a", marginBottom: 8 }}>Parmar Stones &amp; Sons</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", color: "#6b4c2a", letterSpacing: "0.1em" }}>Bansi Paharpur · Bayana · Bharatpur · Rajasthan &nbsp;|&nbsp; © 2025 All Rights Reserved</div>
      </footer>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedProduct(null)} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "#9c6b3c" }}>✕</button>
            <div style={{ width: "100%", height: 100, background: `linear-gradient(135deg, ${selectedProduct.color}, ${selectedProduct.color}88)`, borderRadius: 4, marginBottom: 24, position: "relative", overflow: "hidden" }}>
              <div className="stone-pattern" style={{ opacity: 0.2 }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 24 }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "#faf7f2" }}>{selectedProduct.name}</h2>
              </div>
            </div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", lineHeight: 1.75, color: "#3a2810", marginBottom: 20 }}>{selectedProduct.description}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
              {[
                { label: "Category", val: selectedProduct.category },
                { label: "Origin", val: selectedProduct.origin },
                { label: "Uses", val: selectedProduct.uses },
                { label: "Available Sizes", val: selectedProduct.sizes.join(", ") },
              ].map((row, i) => (
                <div key={i} style={{ background: "#f7f0e6", padding: "12px 16px", borderRadius: 4 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9c6b3c", marginBottom: 4 }}>{row.label}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", color: "#1a1208" }}>{row.val}</div>
                </div>
              ))}
            </div>
            <a href="tel:9521712709" style={{
              display: "inline-block", background: "linear-gradient(135deg, #c4956a, #9c6b3c)", color: "#fff",
              textDecoration: "none", padding: "12px 28px", fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.95rem", letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 3
            }}>📞 Enquire: 9521712709</a>
          </div>
        </div>
      )}
    </div>
  );
}