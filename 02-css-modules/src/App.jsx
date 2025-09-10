import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import styles from "./App.module.css";

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      <Navbar
        cartCount={cartCount}
        toggleTheme={() => setDark((prev) => !prev)}
        dark={dark}
      />
      <main className={styles.productGrid}>
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => setCartCount((c) => c + 1)}
          />
        ))}
      </main>
    </>
  );
}
