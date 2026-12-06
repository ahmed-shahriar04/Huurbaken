"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_LOCALE, LOCALES, translations } from "@/lib/translations";

const STORAGE_KEY = "huurbaken-locale";
const LanguageContext = createContext(null);

function getValue(dictionary, key) {
  return key
    .split(".")
    .reduce((acc, part) => (acc == null ? undefined : acc[part]), dictionary);
}

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && LOCALES.includes(stored)) {
        setLocaleState(stored);
      }
    } catch {
      // Ignore storage access errors in restricted/private contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next) => {
    if (!LOCALES.includes(next)) return;
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const t = useCallback(
    (key) => {
      const value =
        getValue(translations[locale], key) ??
        getValue(translations[DEFAULT_LOCALE], key);
      return value ?? key;
    },
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}