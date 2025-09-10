import { useEffect, useState } from "react";
import Button from "./Button";
import Skeleton from "./Skeleton";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, onAdd }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Skeleton />;

  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.title} loading="lazy" />
      <div className={styles.content}>
        <h2 className={styles.title}>{product.title}</h2>
        <p className={styles.price}>R$ {product.price.toFixed(2)}</p>
        <p className={styles.rating}>{"★".repeat(Math.round(product.rating))}</p>
        <span className={styles.tag}>{product.tag}</span>
        <Button onClick={onAdd}>Adicionar</Button>
      </div>
    </div>
  );
}
