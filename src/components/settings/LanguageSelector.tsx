import { useTranslation } from "react-i18next";
import { useSettings } from "../../hooks/useSettings";
import type { Lang } from "../../types";

export default function LanguageSelector() {
  const { t } = useTranslation();
  const { lang, setLang } = useSettings();
  return (
    <div className="topbar-group">
      <span>{t("topbar.language")}</span>
      <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
        <option value="es">Español</option>
        <option value="en">English</option>
      </select>
    </div>
  );
}