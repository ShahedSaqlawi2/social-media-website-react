import { useState, useEffect } from "react";
import i18n from "../src/i18n";
export const useLanguage = () => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en";
  });
  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    document.body.classList.remove("english", "arabic");
    if (lang === "ar") {
      document.body.classList.add("arabic");
      document.body.setAttribute("dir", "rtl");
    } else {
      document.body.classList.add("english");
      document.body.setAttribute("dir", "ltr");
    }
  }, [lang]);
  const changeLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };
  return { lang, changeLang };
};
