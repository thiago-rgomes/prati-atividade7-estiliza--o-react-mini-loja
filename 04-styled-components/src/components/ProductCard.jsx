import styled from "styled-components";
import Button from "./Button";
import Skeleton from "./Skeleton";
import { useEffect, useState } from "react";
import { common } from "../theme";

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: ${common.radius};
  box-shadow: ${common.shadow};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: ${common.transition};

  &:hover {
    transform: translateY(-4px);
  }
`;

const Img = styled.img`
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const Title = styled.h2`
  font-weight: bold;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Price = styled.p`
  font-weight: bold;
  margin-bottom: 0.25rem;
`;

const Rating = styled.p`
  color: gold;
  margin-bottom: 0.25rem;
`;

const Tag = styled.span`
  background: green;
  color: white;
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: ${common.radius};
  margin-bottom: 0.5rem;
  width: fit-content;
`;

export default function ProductCard({ product, onAdd }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Skeleton />;

  return (
    <Card>
      <Img src={product.image} alt={product.title} loading="lazy" />
      <Content>
        <Title>{product.title}</Title>
        <Price>R$ {product.price.toFixed(2)}</Price>
        <Rating>{"★".repeat(Math.round(product.rating))}</Rating>
        <Tag>{product.tag}</Tag>
        <Button onClick={onAdd}>Adicionar</Button>
      </Content>
    </Card>
  );
}
