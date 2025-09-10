import Button from "./Button";
import Skeleton from "./Skeleton";
import { useEffect, useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Skeleton />;

  return (
    <div className="card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <div className="card-content">
        <h2 className="card-title">{product.title}</h2>
        <p className="price">R$ {product.price.toFixed(2)}</p>
        <p className="rating">{"★".repeat(Math.round(product.rating))}</p>
        <span className="tag">{product.tag}</span>
        <Button onClick={onAdd}>Adicionar</Button>
      </div>
    </div>
  );
}
