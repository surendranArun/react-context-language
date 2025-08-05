import React from "react";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";

const Page3 = () => {
  const { language } = useLanguage();

  return <h1>{translations[language].greeting}, this is Page 3!</h1>;
};

export default Page3;