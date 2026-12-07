import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import i18n from "../i18n";
import type { FontSize, ThemeName, Lang } from "../types";

export interface Settings {
  fontSize: FontSize;
  theme: ThemeName;
  lang: Lang;
  setFontSize: (v: FontSize) => void;
  setTheme: (v: ThemeName) => void;
  setLang: (v: Lang) => void;
}

export const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>(
    () => (localStorage.getItem("fontSize") as FontSize) || "normal"
  );
  const [theme, setTheme] = useState<ThemeName>(
    () => (localStorage.getItem("theme") as ThemeName) || "titanio"
  );
  const [lang, setLang] = useState<Lang>(
    () => (localStorage.getItem("lang") as Lang) || "es"
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-font", fontSize);
    root.setAttribute("data-theme", theme);
    root.setAttribute("lang", lang);
    i18n.changeLanguage(lang);
    localStorage.setItem("fontSize", fontSize);
    localStorage.setItem("theme", theme);
    localStorage.setItem("lang", lang);
  }, [fontSize, theme, lang]);

  return (
    <SettingsContext.Provider
      value={{ fontSize, theme, lang, setFontSize, setTheme, setLang }}
    >
      {children}
    </SettingsContext.Provider>
  );
}