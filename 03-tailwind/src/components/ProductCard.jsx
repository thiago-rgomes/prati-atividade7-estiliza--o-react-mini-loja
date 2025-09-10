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
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        className="w-full aspect-square object-cover"
      />
      <div className="flex flex-col flex-grow p-3">
        <h2 className="font-bold text-sm mb-1 line-clamp-2">{product.title}</h2>
        <p className="font-bold mb-1">R$ {product.price.toFixed(2)}</p>
        <p className="text-yellow-400 mb-1">
          {"★".repeat(Math.round(product.rating))}
        </p>
        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-md mb-2 w-fit">
          {product.tag}
        </span>
        <Button onClick={onAdd}>Adicionar</Button>
      </div>
    </div>
  );
}