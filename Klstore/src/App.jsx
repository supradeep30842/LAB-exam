import React, { useState } from "react";
import "./App.css";

const dummyProducts = [
  { id: 1, name: "Lavender Candle", price: 12.99, image: "https://via.placeholder.com/200?text=Lavender+Candle" },
  { id: 2, name: "Herbal Soap", price: 7.5, image: "https://via.placeholder.com/200?text=Herbal+Soap" },
  { id: 3, name: "Aroma Diffuser", price: 24.99, image: "https://via.placeholder.com/200?text=Aroma+Diffuser" },
  { id: 4, name: "Essential Oil", price: 15.49, image: "https://via.placeholder.com/200?text=Essential+Oil" },
  { id: 5, name: "Bath Salts", price: 9.99, image: "https://via.placeholder.com/200?text=Bath+Salts" },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("home");
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    const existing = cart.find((p) => p.id === product.id);
    if (existing) {
      setCart(cart.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p)));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);

  const filteredProducts = dummyProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.logo}>KLStore</h1>
        <nav style={styles.nav}>
          <button onClick={() => setView("home")} style={styles.navBtn}>Home</button>
          <button onClick={() => setView("cart")} style={styles.navBtn}>Cart ({cart.length})</button>
        </nav>
      </header>

      {/* Hero Section */}
      {view === "home" && (
        <section style={styles.hero}>
          <h2 style={styles.heroTitle}>Curated Finds, Lavender Vibes 🌸</h2>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
        </section>
      )}

      {/* Product Grid */}
      {view === "home" && (
        <div style={styles.grid}>
          {filteredProducts.map((p) => (
            <div key={p.id} style={styles.card}>
              <img src={p.image} alt={p.name} style={styles.image} />
              <h3 style={styles.cardTitle}>{p.name}</h3>
              <p style={styles.price}>${p.price}</p>
              <button style={styles.addBtn} onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Cart Page */}
      {view === "cart" && (
        <div style={styles.cartPage}>
          <h2 style={styles.sectionTitle}>Your Cart 🛒</h2>
          {cart.length === 0 ? (
            <p style={styles.emptyCart}>Your cart is empty!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={styles.cartItem}>
                  <span>{item.name} (x{item.qty})</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                  <button style={styles.removeBtn} onClick={() => removeFromCart(item.id)}>
                    ✖
                  </button>
                </div>
              ))}
              <h3 style={styles.total}>Total: ${total}</h3>
              <button style={styles.checkoutBtn} onClick={() => alert("Checkout complete!")}>
                Checkout
              </button>
            </>
          )}
        </div>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 KLStore | Designed with 💜</p>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "'Dancing Script', cursive, 'Poppins', sans-serif",
    backgroundColor: "#E6E6FA",
    minHeight: "100vh",
    color: "#4B0082",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  header: {
    backgroundColor: "#C8A2C8",
    color: "white",
    width: "100%",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },
  logo: {
    fontSize: "2rem",
    fontFamily: "'Pacifico', cursive",
  },
  nav: {
    display: "flex",
    gap: "1rem",
  },
  navBtn: {
    background: "white",
    color: "#4B0082",
    border: "none",
    borderRadius: "20px",
    padding: "0.5rem 1rem",
    cursor: "pointer",
    fontWeight: "600",
  },
  hero: {
    textAlign: "center",
    padding: "2rem 1rem",
  },
  heroTitle: {
    fontSize: "1.8rem",
    fontFamily: "'Dancing Script', cursive",
  },
  search: {
    marginTop: "1rem",
    padding: "0.5rem 1rem",
    borderRadius: "20px",
    border: "1px solid #B19CD9",
    width: "250px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem",
    padding: "1rem",
    width: "90%",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "1rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  cardTitle: {
    fontFamily: "'Dancing Script', cursive",
    margin: "0.5rem 0",
    fontSize: "1.2rem",
  },
  price: {
    fontWeight: "600",
  },
  addBtn: {
    backgroundColor: "#C8A2C8",
    color: "white",
    border: "none",
    borderRadius: "20px",
    padding: "0.5rem 1rem",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  cartPage: {
    width: "80%",
    maxWidth: "500px",
    background: "white",
    borderRadius: "20px",
    padding: "1.5rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    margin: "1rem 0",
  },
  sectionTitle: {
    fontFamily: "'Pacifico', cursive",
    marginBottom: "1rem",
  },
  emptyCart: {
    textAlign: "center",
    color: "#666",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 0",
    borderBottom: "1px solid #EEE",
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "#C00",
    cursor: "pointer",
    fontSize: "1.2rem",
  },
  total: {
    textAlign: "right",
    marginTop: "1rem",
  },
  checkoutBtn: {
    backgroundColor: "#4B0082",
    color: "white",
    border: "none",
    borderRadius: "20px",
    padding: "0.7rem 1.5rem",
    cursor: "pointer",
    marginTop: "1rem",
    width: "100%",
  },
  footer: {
    marginTop: "auto",
    padding: "1rem",
    fontSize: "0.9rem",
    color: "#4B0082",
  },
};
