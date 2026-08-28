import { useContext } from 'react';
import { LangContext } from '../context/LangContext';
import { tr } from '../i18n/translations';

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error('useLang must be used within a LangProvider');
  const { lang, setLang } = context;
  // shortcut: t(obj) => obj[lang]
  const t = (obj) => tr(obj, lang);
  return { lang, setLang, t };
};
