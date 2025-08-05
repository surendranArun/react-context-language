import React from "react";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";

const Page2 = () => {
  const { language } = useLanguage();

  return <h1>{translations[language].greeting}, welcome to Page 2!</h1>;
};

export default Page2;