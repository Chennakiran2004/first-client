import styled from "styled-components";

export const LandingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

export const Content = styled.div`
  text-align: center;
  color: white;
  max-width: 800px;
  padding: 40px;
`;

export const Title = styled.h1`
  font-size: 56px;
  font-weight: 700;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);

  @media (max-width: 768px) {
    font-size: 40px;
  }
`;

export const Subtitle = styled.h2`
  font-size: 28px;
  font-weight: 400;
  margin-bottom: 30px;
  opacity: 0.95;

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

export const Description = styled.p`
  font-size: 20px;
  margin-bottom: 40px;
  line-height: 1.8;
  opacity: 0.9;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const CTAButton = styled.button`
  padding: 16px 48px;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

export const LanguageInfo = styled.div`
  margin-top: 40px;
  padding: 16px 24px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  backdrop-filter: blur(10px);
  font-size: 16px;
  opacity: 0.9;
`;

export const LanguageLabel = styled.span`
  font-weight: 600;
  margin-right: 8px;
`;

export const LanguageValue = styled.span`
  text-transform: capitalize;
  font-weight: 700;
`;

