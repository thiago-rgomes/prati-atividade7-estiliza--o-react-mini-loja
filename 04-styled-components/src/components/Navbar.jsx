import styled from "styled-components";
import { common } from "../theme";

const Nav = styled.nav`
  position: fixed;
  top: 0; left: 0; right: 0;
  background: ${({ theme }) => theme.card};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  box-shadow: ${common.shadow};
  z-index: 10;
  transition: ${common.transition};
`;

const Logo = styled.div`
  font-weight: bold;
`;

const CartButton = styled.button`
  position: relative;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: inherit;
`;

const CartBadge = styled.span`
  position: absolute;
  top: -0.3rem;
  right: -0.3rem;
  background: red;
  color: white;
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: 9999px;
`;

const Right = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

export default function Navbar({ cartCount, toggleTheme, dark }) {
  return (
    <Nav>
      <Logo>🛍️ Shop</Logo>
      <Right>
        <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
        <CartButton>
          🛒
          {cartCount > 0 && <CartBadge>{cartCount}</CartBadge>}
        </CartButton>
      </Right>
    </Nav>
  );
}
