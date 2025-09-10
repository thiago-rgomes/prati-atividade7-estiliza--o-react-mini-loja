import styled from "styled-components";
import { common } from "../theme";

const StyledButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: ${common.radius};
  font-weight: bold;
  cursor: pointer;
  border: none;
  transition: ${common.transition};
  background: ${({ theme }) => theme.primary};
  color: white;

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
  }
`;

export default function Button({ children, onClick }) {
  return <StyledButton onClick={onClick}>{children}</StyledButton>;
}
