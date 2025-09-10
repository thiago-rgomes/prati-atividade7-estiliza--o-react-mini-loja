import styles from "./Navbar.module.css";
import Button from "./Button";

export default function Navbar({ cartCount, toggleTheme, dark }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>🛍️ Shop</div>
      <div className={styles.actions}>
        <Button onClick={toggleTheme}>
          {dark ? "Light Mode" : "Dark Mode"}
        </Button>
        <button className={styles.cartBtn} aria-label="Carrinho">
          🛒
          {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
