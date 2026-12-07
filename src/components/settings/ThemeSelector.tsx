import { useTranslation } from "react-i18next";
import { useSettings } from "../../hooks/useSettings";
import type { ThemeName } from "../../types";

const themes: ThemeName[] = ["titanio", "oceano", "noche"];

export default function ThemeSelector() {
  const { t } = useTranslation();
  const { theme, setTheme } = useSettings();
  return (
    <div className="topbar-group">
      <span>{t("topbar.theme")}</span>
      {themes.map((th) => (
        <button key={th} className={`chip ${theme === th ? "active" : ""}`}
          onClick={() => setTheme(th)}>
          {t(`themes.${th}`)}
        </button>
      ))}
    </div>
  );
}