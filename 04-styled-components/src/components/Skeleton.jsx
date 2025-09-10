import styled, { keyframes } from "styled-components";
import { common } from "../theme";

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const SkeletonWrapper = styled.div`
  animation: ${pulse} 1.5s infinite;
  background: ${({ theme }) => theme.skeleton};
  border-radius: ${common.radius};
  height: 1rem;
  margin-bottom: 0.5rem;
  aspect-ratio: 1/1;
`;

export default function Skeleton() {
  return <SkeletonWrapper />;
}
