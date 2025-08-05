import React from "react";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";

const Page1 = () => {
  const { language } = useLanguage();
    console.log(language,'==language');
  return <h1>{translations[language].greeting}, this is Page 1!</h1>;
};

export default Page1;