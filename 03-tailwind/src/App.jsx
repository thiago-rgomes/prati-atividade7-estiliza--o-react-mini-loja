import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen">
      <Navbar
        cartCount={cartCount}
        toggleTheme={() => setDark((prev) => !prev)}
        dark={dark}
      />
      <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 mt-18">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => setCartCount((c) => c + 1)}
          />
        ))}
      </main>
    </div>
  );
}
