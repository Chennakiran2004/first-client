import React from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@contexts/LanguageContext";
import {
  LandingContainer,
  Content,
  Title,
  Subtitle,
  Description,
  CTAButton,
  LanguageInfo,
  LanguageLabel,
  LanguageValue,
} from "./Landing.styles";

const Landing: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const handleExplore = () => {
    // Add your navigation or action here
    console.log("Explore clicked");
  };

  return (
    <LandingContainer>
      <Content>
        <Title>{t("landing:title")}</Title>
        <Subtitle>{t("landing:subtitle")}</Subtitle>
        <Description>{t("landing:description")}</Description>
        <CTAButton onClick={handleExplore}>{t("landing:cta")}</CTAButton>
        <LanguageInfo>
          <LanguageLabel>{t("landing:languageInfo")}:</LanguageLabel>
          <LanguageValue>{language}</LanguageValue>
        </LanguageInfo>
      </Content>
    </LandingContainer>
  );
};

export default Landing;

