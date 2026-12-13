import React, { createContext, useContext, useEffect, useState } from "react";
import { languages, translations } from "./translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("ar");

  useEffect(() => {
    const current = languages.find((l) => l.code === lang) || languages[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = current.dir;
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations.ar[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
