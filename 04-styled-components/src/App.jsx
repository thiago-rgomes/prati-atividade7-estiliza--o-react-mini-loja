import { useEffect, useState } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import { lightTheme, darkTheme, common } from "./theme";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: sans-serif;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    transition: ${common.transition};
  }
`;

const ProductGrid = styled.main`
  margin-top: 5rem;
  padding: 1rem;
  display: grid;
  grid-gap: 1rem;
  grid-template-columns: repeat(1, 1fr);

  @media (min-width: 481px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 769px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Navbar
        cartCount={cartCount}
        toggleTheme={() => setDark((prev) => !prev)}
        dark={dark}
      />
      <ProductGrid>
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => setCartCount((c) => c + 1)}
          />
        ))}
      </ProductGrid>
    </ThemeProvider>
  );
}
