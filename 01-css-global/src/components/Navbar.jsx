export default function Navbar({ cartCount, toggleTheme, dark }) {
  return (
    <nav className="navbar">
      <div className="logo" style={{ fontWeight: "bold" }}>🛍️ Shop</div>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <button onClick={toggleTheme} className="btn btn-solid" aria-label="Toggle Theme">{dark ? "Light Mode" : "Dark Mode"}</button>
        <button className="cart-btn" aria-label="Carrinho">
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}