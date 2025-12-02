import styled from "styled-components";

/**
 * styled-components demonstrates CSS-in-JS with dynamic props.
 * These cards are used for lightweight callouts across pages.
 */
export const StyledCard = styled.section`
  border-radius: 1rem;
  padding: 1.5rem;
  border: 1px solid rgba(148, 163, 184, 0.5);
  background: linear-gradient(
      135deg,
      rgba(14, 165, 233, 0.08),
      rgba(16, 185, 129, 0.08)
    ),
    #0f172a;
  color: #e2e8f0;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3);
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-4px);
  }

  h2 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  p {
    font-size: 0.95rem;
    color: rgba(226, 232, 240, 0.85);
  }
`;
