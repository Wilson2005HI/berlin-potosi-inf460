import { useTranslation } from "react-i18next";
import { useSettings } from "../../hooks/useSettings";
import type { FontSize } from "../../types";

const sizes: FontSize[] = ["pequeno", "medio", "normal", "grande", "extragrande"];

export default function FontSizeSelector() {
  const { t } = useTranslation();
  const { fontSize, setFontSize } = useSettings();
  return (
    <div className="topbar-group">
      <span>{t("topbar.fontSize")}</span>
      {sizes.map((s) => (
        <button key={s} className={`chip ${fontSize === s ? "active" : ""}`}
          onClick={() => setFontSize(s)}>
          {t(`fonts.${s}`)}
        </button>
      ))}
    </div>
  );
}