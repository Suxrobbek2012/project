import { createContext, useState, useCallback } from 'react';

export const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    return localStorage.getItem('hotel_lang') || 'uz';
  });

  const setLang = useCallback((code) => {
    setLangState(code);
    localStorage.setItem('hotel_lang', code);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
};
